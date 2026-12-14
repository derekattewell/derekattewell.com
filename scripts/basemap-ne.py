"""Make a coastline basemap for a long trip from Natural Earth alone.

    python3 scripts/basemap-ne.py <out.json> <west> <south> <east> <north> \
        <natural earth dir> "<Region>[,<Region>...]" [road refs] [aspect] [pad] [borders]

For trips that cover hundreds of kilometres of coast (scripts/basemap.py
does one island from ISTAT, scripts/basemap-overture.py an inland valley).
At that scale Natural Earth's 1:10m data is as fine as the map can show.

Natural Earth is public domain. The directory must hold these files from
nvkelso/natural-earth-vector (geojson/):
  ne_10m_land, ne_10m_minor_islands, ne_10m_lakes,
  ne_10m_rivers_lake_centerlines, ne_10m_roads,
  ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces,
  ne_10m_admin_1_states_provinces_lines

- The regions name the states or provinces drawn in the locator inset. A
  country's name (from ne_10m_admin_0_countries, such as `Ireland` or
  `United Kingdom`) draws the whole country. A region whose name another
  country also uses takes its country after an @, as `West Coast@New
  Zealand` (the Gambia has a West Coast too).
- Road refs (default 5,101,1) are the route numbers of the highways to draw.
- Aspect is the map's width over its height (below 1 for a north-south
  trip, which the page then lays out beside the list of stops); pad is the
  margin round the route as a share of its width.
- Borders is `all` (default: state and province lines and national borders)
  or `national` (only borders between countries, for a country whose
  provinces or counties would crowd the map, such as Ireland).

Needs shapely (pip install shapely), used only here.

Coordinates on a public map stay at town level. Never draw photo GPS.
"""
import json, os, sys
import shapely
from shapely.geometry import box, shape

out = sys.argv[1]
w, s, e, n = map(float, sys.argv[2:6])
ne, regions = sys.argv[6], sys.argv[7].split(',')
refs = set((sys.argv[8] if len(sys.argv) > 8 else '5,101,1').split(','))
aspect = float(sys.argv[9]) if len(sys.argv) > 9 else 0.55
pad = float(sys.argv[10]) if len(sys.argv) > 10 else 1.0
levels = sys.argv[11] if len(sys.argv) > 11 else 'all'
clip = box(w, s, e, n)

def features(name, keep=lambda p: True):
    for f in json.load(open(os.path.join(ne, f'{name}.geojson')))['features']:
        if f['geometry'] and keep(f['properties']):
            g = shape(f['geometry'])
            if g.intersects(clip):
                yield f['properties'], g

def union(name, keep=lambda p: True):
    return shapely.union_all([g for _, g in features(name, keep)]).intersection(clip)

def rings(g, tol, min_area):
    polys = [g] if g.geom_type == 'Polygon' else list(getattr(g, 'geoms', []))
    res = []
    for p in polys:
        if p.geom_type != 'Polygon' or p.area < min_area:
            continue
        p = p.simplify(tol, preserve_topology=True)
        if not p.is_empty:
            res.append([[round(x, 3), round(y, 3)] for x, y in p.exterior.coords])
    return res

def paths(g, tol):
    g = shapely.line_merge(g) if g.geom_type == 'MultiLineString' else g
    parts = [g] if g.geom_type == 'LineString' else list(getattr(g, 'geoms', []))
    return [[[round(x, 3), round(y, 3)] for x, y in p.simplify(tol).coords] for p in parts if p.geom_type == 'LineString']

land = shapely.union_all([union('ne_10m_land'), union('ne_10m_minor_islands')])
lakes = union('ne_10m_lakes')
rivers = union('ne_10m_rivers_lake_centerlines', lambda p: (p.get('scalerank') or 99) <= 6)
roads = union('ne_10m_roads', lambda p: p.get('type') in ('Major Highway', 'Secondary Highway') and str(p.get('name')) in refs)

# State and province lines, and the borders between countries.
countries = {p['ADM0_A3']: g for p, g in features('ne_10m_admin_0_countries')}
national = shapely.union_all([
    countries[a].boundary.intersection(countries[b].boundary)
    for i, a in enumerate(countries) for b in list(countries)[i + 1:]
]) if len(countries) > 1 else shapely.GeometryCollection()
border = (national if levels == 'national' else shapely.union_all([union('ne_10m_admin_1_states_provinces_lines'), national])).intersection(clip)

region = shapely.union_all([
    shape(f['geometry']) for f in json.load(open(os.path.join(ne, 'ne_10m_admin_1_states_provinces.geojson')))['features']
    if f['properties'].get('name') in regions
    or f"{f['properties'].get('name')}@{f['properties'].get('admin')}" in regions
] + [
    shape(f['geometry']) for f in json.load(open(os.path.join(ne, 'ne_10m_admin_0_countries.geojson')))['features']
    if f['properties'].get('ADMIN') in regions
]).buffer(0)

json.dump({
    'source': 'Natural Earth 1:10m (public domain): land, lakes, rivers, roads and borders',
    'credit': 'Coastline, rivers and roads from Natural Earth.',
    'bounds': [w, s, e, n],
    'land': rings(land, 0.01, 0.0005),
    'water': rings(lakes, 0.01, 0.002),
    'rivers': paths(rivers, 0.01),
    'roads': paths(roads, 0.01),
    'borders': paths(border, 0.01),
    'outline': rings(region, 0.08, 0.05),
    'aspect': aspect,
    'pad': pad,
}, open(out, 'w'), separators=(',', ':'))
