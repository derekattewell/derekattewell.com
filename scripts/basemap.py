"""Make a basemap for a trip page from ISTAT boundaries.

    python3 scripts/basemap.py <regions.geojson> <out.json> <west> <south> <east> <north> [region]

<regions.geojson> is openpolis/geojson-italy `geojson/limits_IT_regions.geojson`
(ISTAT, CC BY 4.0: credit ISTAT wherever the map is shown). The region
(default Sicilia) is clipped to the box, simplified to about 100 m, and
written as lon/lat rings; an outline of the whole region, simplified to about
2 km, is kept for the locator inset. Needs shapely (pip install shapely),
used only here.

Coordinates on a public map stay at town level. Never draw photo GPS.
"""
import json, sys
from shapely.geometry import shape, box

src, out, w, s, e, n = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:7])
name = sys.argv[7] if len(sys.argv) > 7 else 'Sicilia'
region = next(f for f in json.load(open(src))['features'] if f['properties']['reg_name'] == name)
geom = shape(region['geometry']).buffer(0)

def rings(g, tol, min_area):
    polys = [g] if g.geom_type == 'Polygon' else list(getattr(g, 'geoms', []))
    res = []
    for p in polys:
        p = p.simplify(tol, preserve_topology=True)
        if p.is_empty or p.area < min_area: continue
        res.append([[round(x, 4), round(y, 4)] for x, y in p.exterior.coords])
    return res

detail = geom.intersection(box(w, s, e, n))
json.dump({
    'source': 'ISTAT administrative boundaries via openpolis/geojson-italy, CC BY 4.0',
    'bounds': [w, s, e, n],
    'land': rings(detail, 0.0009, 0.000004),
    'outline': rings(geom, 0.02, 0.004),
}, open(out, 'w'), separators=(',', ':'))
