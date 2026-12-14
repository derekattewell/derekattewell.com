"""Make a basemap for one island of a trip in parts: coastline, lakes, main roads.

    python3 scripts/basemap-island.py <out.json> <west> <south> <east> <north> \
        <natural earth dir> <inset west,south,east,north> [aspect] [pad]

For an island too small for Natural Earth's coastline (scripts/basemap-ne.py
draws long coasts at 1:10m, which turns an island 50 km across into a
handful of corners). Here:

- The coastline is OpenStreetMap's, from Overture Maps' land polygons, and
  lakes and reservoirs from its water, read straight from its public S3
  bucket for the box only (ODbL: credit OpenStreetMap wherever it is shown).
- Main roads (motorway, trunk, primary) from Overture's road segments, drawn
  thin under the route.
- The locator inset is Natural Earth's land (public domain) inside the inset
  box, such as the archipelago and the coast the trip flew to, with the
  island's box marked on it. The directory must hold ne_10m_land and
  ne_10m_minor_islands from nvkelso/natural-earth-vector (geojson/).

Needs pyarrow and shapely (pip install pyarrow shapely), used only here.

Coordinates on a public map stay at town level. Never draw photo GPS.
"""
import json, os, sys
import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import shapely
from shapely.geometry import box, shape

RELEASE = 'overturemaps-us-west-2/release/2026-11-18.0'

out = sys.argv[1]
w, s, e, n = map(float, sys.argv[2:6])
ne = sys.argv[6]
iw, is_, ie, in_ = map(float, sys.argv[7].split(','))
aspect = float(sys.argv[8]) if len(sys.argv) > 8 else 2.0
pad = float(sys.argv[9]) if len(sys.argv) > 9 else 0.08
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
            res.append([[round(x, 5), round(y, 5)] for x, y in p.exterior.coords])
    return res

def paths(g, tol):
    g = shapely.line_merge(g) if g.geom_type == 'MultiLineString' else g
    parts = [g] if g.geom_type == 'LineString' else list(getattr(g, 'geoms', []))
    return [[[round(x, 5), round(y, 5)] for x, y in p.simplify(tol).coords] for p in parts if p.geom_type == 'LineString']

# The island: OpenStreetMap's coastline polygons (land, island and islet).
land = overture('theme=base/type=land', ['class', 'geometry'],
                pc.field('class').isin(['land', 'island', 'islet']))
ground = shapely.union_all([shapely.from_wkb(r['geometry']) for r in land]).intersection(clip)

# Crater lakes and reservoirs, small ponds left out.
water = overture('theme=base/type=water', ['subtype', 'geometry'],
                 pc.field('subtype').isin(['lake', 'reservoir']))
lakes = shapely.union_all([shapely.from_wkb(r['geometry']) for r in water]).intersection(ground)

segs = overture('theme=transportation/type=segment', ['geometry'],
                pc.field('class').isin(['motorway', 'trunk', 'primary']))
roads = shapely.union_all([shapely.from_wkb(r['geometry']) for r in segs]).intersection(clip)

# The locator: Natural Earth's land in the inset box.
ibox = box(iw, is_, ie, in_)
def ne_land(name):
    for f in json.load(open(os.path.join(ne, f'{name}.geojson')))['features']:
        if f['geometry']:
            g = shape(f['geometry'])
            if g.intersects(ibox):
                yield g.intersection(ibox)
region = shapely.union_all(list(ne_land('ne_10m_land')) + list(ne_land('ne_10m_minor_islands'))).buffer(0)

json.dump({
    'source': 'Coastline, lakes and roads from OpenStreetMap via Overture Maps (ODbL); locator from Natural Earth',
    'credit': 'Coastline, lakes and roads © OpenStreetMap contributors.',
    'bounds': [w, s, e, n],
    'land': rings(ground, 0.0002, 0.000002),
    'water': rings(lakes, 0.0001, 0.0000005),
    'roads': paths(roads, 0.0004),
    'outline': rings(region, 0.02, 0.0005),
    'aspect': aspect,
    'pad': pad,
}, open(out, 'w'), separators=(',', ':'))
print(out, round(os.path.getsize(out) / 1024), 'KB')
