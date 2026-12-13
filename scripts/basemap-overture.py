"""Make an inland basemap for a trip page: lakes, highways and borders.

    python3 scripts/basemap-overture.py <out.json> <west> <south> <east> <north> \
        <provinces.geojson> <province lines.geojson> "<Region>[,<Region>...]" [road refs]

For trips with no coastline to draw (scripts/basemap.py does coastlines).

- Lakes and highways come from Overture Maps (OpenStreetMap data, ODbL:
  credit OpenStreetMap wherever the map is shown), read straight from its
  public S3 bucket for the box only.
- Borders and the locator outline come from Natural Earth (public domain):
  `ne_10m_admin_1_states_provinces.geojson` and
  `ne_10m_admin_1_states_provinces_lines.geojson` from
  nvkelso/natural-earth-vector.
- The regions name the provinces or states drawn in the locator inset.
- Road refs (default 1,93,40,742) are the route numbers of the roads to
  draw.

Needs pyarrow and shapely (pip install pyarrow shapely), used only here.

Coordinates on a public map stay at town level. Never draw photo GPS.
"""
import json, sys
import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import shapely
from shapely.geometry import box, shape

RELEASE = 'overturemaps-us-west-2/release/2026-11-18.0'

out = sys.argv[1]
w, s, e, n = map(float, sys.argv[2:6])
provinces, lines, regions = sys.argv[6], sys.argv[7], sys.argv[8].split(',')
refs = set((sys.argv[9] if len(sys.argv) > 9 else '1,93,40,742').split(','))
clip = box(w, s, e, n)

fs = pafs.S3FileSystem(anonymous=True, region='us-west-2')
inside = (
    (pc.field('bbox', 'xmax') > w) & (pc.field('bbox', 'xmin') < e)
    & (pc.field('bbox', 'ymax') > s) & (pc.field('bbox', 'ymin') < n)
)

def overture(kind, columns, extra):
    d = ds.dataset(f'{RELEASE}/{kind}', filesystem=fs, format='parquet')
    return d.to_table(columns=columns, filter=inside & extra).to_pylist()

def rings(g, tol, min_area):
    polys = [g] if g.geom_type == 'Polygon' else list(getattr(g, 'geoms', []))
    res = []
    for p in polys:
        if p.geom_type != 'Polygon' or p.area < min_area:
            continue
        p = p.simplify(tol, preserve_topology=True)
        if not p.is_empty:
            res.append([[round(x, 4), round(y, 4)] for x, y in p.exterior.coords])
    return res

def paths(g, tol):
    g = shapely.line_merge(g) if g.geom_type == 'MultiLineString' else g
    parts = [g] if g.geom_type == 'LineString' else list(getattr(g, 'geoms', []))
    return [[[round(x, 4), round(y, 4)] for x, y in p.simplify(tol).coords] for p in parts if p.geom_type == 'LineString']

# Lakes: OpenStreetMap lakes and reservoirs, merged, small ponds left out.
water = overture('theme=base/type=water', ['subtype', 'geometry'],
                 pc.field('subtype').isin(['lake', 'reservoir']))
lakes = shapely.union_all([shapely.from_wkb(r['geometry']) for r in water]).intersection(clip)

# Highways, by route number.
segs = overture('theme=transportation/type=segment', ['routes', 'geometry'],
                pc.field('class').isin(['motorway', 'trunk', 'primary', 'secondary']))
roads = shapely.union_all([
    shapely.from_wkb(r['geometry']) for r in segs
    if any((x.get('ref') or '') in refs for x in (r['routes'] or []))
]).intersection(clip)

# Borders inside the box, and the regions' outline for the locator.
border = shapely.union_all([
    shape(f['geometry']) for f in json.load(open(lines))['features'] if f['geometry']
]).intersection(clip)
region = shapely.union_all([
    shape(f['geometry']) for f in json.load(open(provinces))['features']
    if f['properties'].get('name') in regions
]).buffer(0)

json.dump({
    'source': 'Lakes and roads from OpenStreetMap via Overture Maps (ODbL); borders from Natural Earth',
    'credit': 'Lakes and roads © OpenStreetMap contributors.',
    'bounds': [w, s, e, n],
    # All land: the box is filled and the lakes drawn over it.
    'land': [[[w, s], [e, s], [e, n], [w, n], [w, s]]],
    'water': rings(lakes, 0.0003, 0.000005),
    'roads': paths(roads, 0.0008),
    'borders': paths(border, 0.002),
    'outline': rings(region, 0.05, 0.05),
    # Taller than the coastline maps: inland routes here run north-south.
    'aspect': 1.6,
    'pad': 0.2,
}, open(out, 'w'), separators=(',', ':'))
