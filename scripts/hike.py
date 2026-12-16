"""Trail maps for the stops of a trip where we walked: each stop with a `hike`
gets a map of its own, close in, apart from the trip's road map.

    python3 scripts/hike.py <entry slug> [cache dir]

A stay's `stay.map` makes the same kind of map, filed under "stay", with
the same box and labels and no walks, trails or streams.

A stop's `hike` in the entry:

    hike:
      box: [west, south, east, north]       # the map's box, typed by hand
      labels:                               # names to show, placed where OpenStreetMap has them
        - Lake O'Hara                       #   (lakes, waterfalls and springs, glaciers, peaks, passes)
        - {name: Opabin Prospect, kind: view, at: [lat, lon]}   # or typed by hand (also kind: camp)
      walks:
        - name: Lake McArthur
          date: 14 July
          points: [[lat, lon], ...]         # start, waypoints, end: by hand, on the trail
          back: true                        # out and back the same way

For each it writes, under the stop's id in src/data/hikes/<slug>.json:
- every trail in the box, simplified, to draw faintly
- each walk, routed on foot along the trails through its points
  (scripts/route.py, trails before roads), and its length
- the lakes and streams in the box
- the labels, at the OpenStreetMap feature of that name
- a relief image (Copernicus DEM, shaded, contours every 50 m,
  heavier every 250 m, glaciers, in the site's greys), written to
  <cache>/<slug>-<stop>-<hash>.png: upload it to R2 under maps/ with that
  name (served resized like a photo). The hash changes when the image does.

Trails, lakes and names are OpenStreetMap's, via Overture Maps (ODbL).
Never route or place anything from photo GPS.

Needs what scripts/route.py and scripts/relief.py need.
"""
import json, math, os, re, sys, unicodedata
import numpy as np
import shapely
from shapely.geometry import LineString, box as Box
import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import yaml

sys.path.insert(0, os.path.dirname(__file__))
import route as R

RELEASE = R.RELEASE
root = os.path.join(os.path.dirname(__file__), '..')


def slugify(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', s))


_fs = None
def dataset(kind):
    global _fs
    _fs = _fs or pafs.S3FileSystem(anonymous=True, region='us-west-2')
    return ds.dataset(f'{RELEASE}/{kind}', filesystem=_fs, format='parquet')


def inside(w, s, e, n):
    return ((pc.field('bbox', 'xmax') > w) & (pc.field('bbox', 'xmin') < e)
            & (pc.field('bbox', 'ymax') > s) & (pc.field('bbox', 'ymin') < n))


def line(coords, k, tol, digits=5):
    """[lon, lat] pairs, simplified to what the map can show."""
    g = LineString([(x * k, y) for x, y in coords]).simplify(tol)
    return [[round(x / k, digits), round(y, digits)] for x, y in g.coords]


def rings(g, k, tol, least=0):
    """Each lake's shore and its islands' shores, leaving out any smaller
    than `least` (square degrees of latitude)."""
    out = []
    for p in getattr(g, 'geoms', [g]):
        if p.geom_type != 'Polygon' or p.is_empty:
            continue
        for r in [p.exterior, *p.interiors]:
            if least and shapely.Polygon(r).area * k < least:
                continue
            c = line(list(r.coords), k, tol)
            if len(c) >= 4:
                out.append(c)
    return out


def relief(png, w, s, e, n, width=1600):
    import rasterio
    from rasterio.merge import merge
    from scipy.ndimage import zoom, gaussian_filter
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from matplotlib.colors import LightSource

    k = math.cos(math.radians((s + n) / 2))
    height = round(width * (n - s) / ((e - w) * k))
    def tile(lat, lon):
        name = f'Copernicus_DSM_COG_10_{"N" if lat >= 0 else "S"}{abs(lat):02d}_00_{"E" if lon >= 0 else "W"}{abs(lon):03d}_00_DEM'
        return f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif'
    srcs = [rasterio.open(tile(lat, lon)) for lat in range(math.floor(s), math.ceil(n)) for lon in range(math.floor(w), math.ceil(e))]
    dem, _ = merge(srcs, bounds=(w, s, e, n))
    dem = zoom(dem[0].astype('float32'), (height / dem.shape[1], width / dem.shape[2]), order=3)
    cell = (e - w) / width * 111320 * k

    ice = [shapely.from_wkb(r['geometry']) for r in dataset('theme=base/type=land').to_table(
        columns=['geometry'], filter=inside(w, s, e, n) & (pc.field('class') == 'glacier')).to_pylist()]
    ice = shapely.union_all([g for g in ice if g.geom_type in ('Polygon', 'MultiPolygon')] or [shapely.Point()]).intersection(Box(w, s, e, n))

    # The site's cool greys, darker with height, shadowed away from a
    # northwest light: shaded and contoured, unlike the flat road maps.
    ls = LightSource(azdeg=315, altdeg=38)
    shade = ls.hillshade(dem, vert_exag=1.2, dx=cell, dy=cell)
    lo, hi = float(np.nanpercentile(dem, 2)), float(np.nanpercentile(dem, 98))
    low, high = np.array([0xf1, 0xf3, 0xf5]) / 255, np.array([0xc7, 0xcf, 0xd7]) / 255
    t = np.clip((dem - lo) / max(hi - lo, 1), 0, 1)[..., None]
    base = low * (1 - t) + high * t
    flat = math.sin(math.radians(38))
    rgb = np.clip(base * (1 + 0.42 * (shade[..., None] - flat)), 0, 0.955)

    dpi = 100
    fig = plt.figure(figsize=(width / dpi, height / dpi), dpi=dpi)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_axis_off()
    ax.imshow(rgb, extent=(w, e, s, n), origin='upper', interpolation='bilinear', aspect='auto')
    for p in getattr(ice, 'geoms', [ice]):
        if p.geom_type == 'Polygon' and not p.is_empty:
            xs, ys = p.exterior.xy
            ax.fill(xs, ys, facecolor=(1, 1, 1, 0.85), edgecolor='#9aa5b1', lw=0.7)
    smooth = gaussian_filter(dem, 2.0)
    lon = np.linspace(w, e, width); lat = np.linspace(n, s, height)
    a, b = math.floor(np.nanmin(smooth) / 50) * 50, math.ceil(np.nanmax(smooth) / 50) * 50
    ax.contour(lon, lat, smooth, levels=[z for z in range(a, b + 1, 50) if z % 250], colors='#6b7785', linewidths=0.5, alpha=0.5)
    ax.contour(lon, lat, smooth, levels=[z for z in range(a, b + 1, 50) if z % 250 == 0], colors='#4f5b69', linewidths=1.0, alpha=0.65)
    ax.set_xlim(w, e); ax.set_ylim(s, n)
    fig.savefig(png, dpi=dpi)
    plt.close(fig)
    return width, height, int(np.nanmin(dem)), int(np.nanmax(dem))


def main():
    slug = sys.argv[1]
    R.cache = sys.argv[2] if len(sys.argv) > 2 else R.cache
    os.makedirs(R.cache, exist_ok=True)
    text = open(os.path.join(root, 'src/content/entries', f'{slug}.md')).read()
    front = yaml.safe_load(text.split('---')[1])
    # Each stop's hike, and a stay's map of where we stayed (the same kind of
    # map, with no walks), filed under "stay".
    maps = [(slugify(stop['place']), stop['place'], stop['hike']) for stop in front.get('route') or [] if stop.get('hike')]
    if (front.get('stay') or {}).get('map'):
        maps.append(('stay', front['stay']['place'], {**front['stay']['map'], 'walks': []}))
    out = {}
    for sid, place, h in maps:
        w, s, e, n = h['box']
        k = math.cos(math.radians((s + n) / 2))
        tol = (e - w) * k / 2500
        clip = Box(w, s, e, n)
        print(f'{place} ({sid})', flush=True)
        # A stay's map is wider and simpler, about the lake, not the walking:
        # no trails or streams, no ponds smaller than a few pixels.
        stay = sid == 'stay'
        least = (e - w) * k * (n - s) / 20000 if stay else 0
        if stay:
            tol *= 3

        # Trails: every path in the box, from the cached tiles route.py uses.
        trails = []
        for ix in ([] if stay else range(math.floor(w / R.TILE), math.floor(e / R.TILE) + 1)):
            for iy in range(math.floor(s / R.TILE), math.floor(n / R.TILE) + 1):
                for r in R.tile(ix, iy).to_pylist():
                    if r['class'] not in R.TRAILS:
                        continue
                    g = shapely.from_wkb(r['geometry']).intersection(clip)
                    for part in getattr(g, 'geoms', [g]):
                        if part.geom_type == 'LineString' and part.length > 0:
                            trails.append(line(list(part.coords), k, tol))
        print(f'  {len(trails)} trails')

        walks = []
        for wk in h['walks']:
            pts = wk['points']
            print(f'  walk: {wk["name"]}')
            # One leg at a time, from each point to the next, so a walk can go
            # out to somewhere and come back part of the way it went.
            coords, km = [], 0
            for p, q in zip(pts, pts[1:]):
                c, d = R.leg_path({'lat': p[0], 'lon': p[1]}, {'lat': q[0], 'lon': q[1]}, 'foot')
                coords += c if not coords else c[1:]
                km += d
            if wk.get('back'):
                km *= 2
            walks.append({'name': wk['name'], 'date': wk.get('date'), 'back': bool(wk.get('back')),
                          'km': round(km, 1), 'path': line(coords, k, tol / 2)})
            print(f'    {km:.1f} km')

        water = dataset('theme=base/type=water').to_table(
            columns=['names', 'subtype', 'class', 'geometry'], filter=inside(w, s, e, n)).to_pylist()
        lakes, streams, named = [], [], {}
        for r in water:
            g = shapely.from_wkb(r['geometry'])
            name = (r['names'] or {}).get('primary')
            if r['class'] in ('waterfall', 'spring') and name and g.geom_type == 'Point':
                named.setdefault(name, ('falls', g))
            elif g.geom_type in ('Polygon', 'MultiPolygon'):
                # The biggest piece of that name inside the map (a long lake or
                # reservoir can come in pieces, most of them elsewhere).
                inner = g.intersection(clip)
                if name and not inner.is_empty and (name not in named or inner.area > named[name][1].area):
                    named[name] = ('lake', inner)
                c = g.intersection(clip)
                if not c.is_empty:
                    lakes += rings(c, k, tol, least)
            elif not stay and r['subtype'] in ('river', 'stream') and g.geom_type in ('LineString', 'MultiLineString'):
                c = g.intersection(clip)
                for p in getattr(c, 'geoms', [c]):
                    if p.geom_type == 'LineString' and p.length > 0:
                        streams.append(line(list(p.coords), k, tol))
        land = dataset('theme=base/type=land').to_table(
            columns=['names', 'class', 'geometry', 'elevation'],
            filter=inside(w, s, e, n) & pc.field('class').isin(['peak', 'saddle', 'glacier', 'viewpoint'])).to_pylist()
        kinds = {'peak': 'peak', 'saddle': 'pass', 'glacier': 'glacier', 'viewpoint': 'view'}
        for r in land:
            name = (r['names'] or {}).get('primary')
            g = shapely.from_wkb(r['geometry'])
            if name and g.intersects(clip):
                named.setdefault(name, (kinds[r['class']], g))
        labels = []
        for name in h.get('labels', []):
            if isinstance(name, dict):
                labels.append({'name': name['name'], 'kind': name['kind'], 'lat': name['at'][0], 'lon': name['at'][1]})
                continue
            if name not in named:
                sys.exit(f'  no "{name}" in OpenStreetMap inside the box; names there: {sorted(named)}')
            kind, g = named[name]
            p = g if g.geom_type == 'Point' else g.intersection(clip).representative_point()
            labels.append({'name': name, 'kind': kind, 'lat': round(p.y, 5), 'lon': round(p.x, 5)})

        png = os.path.join(R.cache, f'{slug}-{sid}.png')
        width, height, zlo, zhi = relief(png, w, s, e, n)
        # Named by its contents: a redrawn image gets a new address, so no
        # cache anywhere can serve the old one in its place.
        import hashlib
        tag = hashlib.sha1(open(png, 'rb').read()).hexdigest()[:8]
        name = f'{slug}-{sid}-{tag}.png'
        os.replace(png, os.path.join(R.cache, name))
        print(f'  relief {os.path.join(R.cache, name)} {width}x{height}, {zlo}–{zhi} m: upload to R2 at maps/{name}')
        out[sid] = {
            'box': [w, s, e, n], 'aspect': round((e - w) * k / (n - s), 4),
            'relief': {'src': f'maps/{name}', 'width': width, 'height': height},
            'trails': trails, 'walks': walks, 'lakes': lakes, 'streams': streams, 'labels': labels,
            # What it was made from, so the page can tell when to run this again.
            'from': {'box': h['box'], 'labels': [l if isinstance(l, str) else {'name': l['name'], 'kind': l['kind'], 'at': l['at']} for l in h.get('labels', [])], 'walks': [
                {'name': wk['name'], **({'date': wk['date']} if wk.get('date') else {}),
                 'back': bool(wk.get('back')), 'points': wk['points']} for wk in h['walks']]},
        }

    dest = os.path.join(root, 'src/data/hikes', f'{slug}.json')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    json.dump({
        'source': 'Trails, lakes and names from OpenStreetMap via Overture Maps (ODbL); relief from the Copernicus DEM. Made by scripts/hike.py',
        'credit': 'Trails, lakes and names © OpenStreetMap contributors. Relief from the Copernicus DEM, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA.',
        'hikes': out,
    }, open(dest, 'w'), separators=(',', ':'), ensure_ascii=False)
    print(f'wrote {dest}: {os.path.getsize(dest) // 1024} KB')


if __name__ == '__main__':
    main()
