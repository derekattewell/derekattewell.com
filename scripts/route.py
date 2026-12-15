"""Route a trip's map along real roads and trails.

    python3 scripts/route.py <entry slug> [cache dir]

For each leg of the entry's `route` that goes by road, rail or on foot, this
finds the likeliest way from the stop before, through the leg's `via` points,
to the stop: the quickest by road, the shortest by rail (through the stations
given as vias), the shortest on foot (trails before roads).
The network is OpenStreetMap's, from Overture Maps (ODbL: credit
OpenStreetMap wherever the map is shown), read from its public S3 bucket in
tiles that are cached (default /tmp/route-cache) so a second run is quick.

It writes src/data/routes/<slug>.json. The trip page fails to build if a
leg's stops or vias no longer match that file, so run this again after
changing them.

Vias are waypoints the route must pass: put them on the road or trail that
was taken (a town on the highway, a pass on the trail), not just somewhere
near it. A via is matched to the nearest highway or trail, a stop to the
nearest road or trail of any kind (by rail, both to the nearest track: a
stop up a cable car joins the line where the cable car leaves it). Ferry and air legs are not routed:
the map draws them as before.

Needs pyarrow, shapely, networkx and pyyaml (pip install ...), used only here.

The route follows public roads and trails between stops that are typed in
by hand at town level. Never route from photo GPS.
"""
import json, math, os, sys
import networkx as nx
import numpy as np
import pyarrow as pa
import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import pyarrow.parquet as pq
import shapely
import yaml
from shapely import STRtree
from shapely.geometry import LineString
from shapely.ops import substring

RELEASE = 'overturemaps-us-west-2/release/2026-11-18.0'
TILE = 0.5  # degrees

# By road: km/h by class, for the quickest way. Streets and service roads
# only near the stops, to reach a beach or a campground, never as a short cut.
ROAD = {'motorway': 110, 'trunk': 90, 'primary': 80, 'secondary': 70, 'tertiary': 60, 'unclassified': 45}
LOCAL = {'residential': 30, 'living_street': 15, 'service': 20}
LOCAL_KM = 4
# On foot: metres walked count this many times over, so trails win over roads.
FOOT = {'path': 1, 'footway': 1, 'bridleway': 1.1, 'track': 1.1, 'steps': 1.2, 'pedestrian': 1.2,
        'cycleway': 1.3, 'service': 2, 'unclassified': 2, 'residential': 2, 'living_street': 2,
        'tertiary': 3, 'secondary': 4, 'primary': 4, 'trunk': 6}
TRAILS = {'path', 'footway', 'bridleway', 'track', 'steps', 'pedestrian', 'cycleway'}
# A path that is part of a waymarked hiking route (the Great Divide Trail is
# one) is preferred; a named scramble or alpine route ("Mount Turner Route",
# "Marvel Peak Traverse") is avoided unless there is no other way.
ON_ROUTE, SCRAMBLE = 0.8, 4
CLASSES = sorted(set(ROAD) | set(LOCAL) | set(FOOT))

# Tiles of roads and trails are cached here (scripts/hike.py shares them).
cache = '/tmp/route-cache'
root = os.path.join(os.path.dirname(__file__), '..')

_dataset = None
def segments():
    global _dataset
    if _dataset is None:
        fs = pafs.S3FileSystem(anonymous=True, region='us-west-2')
        _dataset = ds.dataset(f'{RELEASE}/theme=transportation/type=segment', filesystem=fs, format='parquet')
    return _dataset

def tile(ix, iy):
    """Every road and trail touching one tile, from the cache or Overture."""
    f = os.path.join(cache, f'{ix}_{iy}.parquet')
    if not os.path.exists(f):
        w, s = ix * TILE, iy * TILE
        e, n = w + TILE, s + TILE
        inside = ((pc.field('bbox', 'xmax') > w) & (pc.field('bbox', 'xmin') < e)
                  & (pc.field('bbox', 'ymax') > s) & (pc.field('bbox', 'ymin') < n))
        t = segments().to_table(columns=['id', 'class', 'names', 'routes', 'connectors', 'geometry'],
                                filter=inside & (pc.field('subtype') == 'road') & pc.field('class').isin(CLASSES))
        pq.write_table(t, f + '.part')
        os.replace(f + '.part', f)
        print(f'  fetched tile {w:g},{s:g}: {t.num_rows} segments', flush=True)
    return pq.read_table(f)

# A long drive (Berlin to Prague, wider than LONG degrees) is found on the
# motorways and trunk roads alone, in bigger tiles, with every road only
# within NEAR degrees of its stops and vias: all of them across a country
# would be millions of streets the quickest way never uses.
LONG, NEAR, BIG = 1.0, 0.5, 2.0
MAJOR = ['motorway', 'trunk']

# By rail: mainline and narrow-gauge track, the shortest way. Trams, metros
# and funiculars are left out: a city's tramlines are not the way a train went.
RAIL = ['standard_gauge', 'narrow_gauge']

def rail_tile(ix, iy):
    """The railway lines touching one big tile, cached."""
    f = os.path.join(cache, f'rail_{ix}_{iy}.parquet')
    if not os.path.exists(f):
        w, s = ix * BIG, iy * BIG
        e, n = w + BIG, s + BIG
        inside = ((pc.field('bbox', 'xmax') > w) & (pc.field('bbox', 'xmin') < e)
                  & (pc.field('bbox', 'ymax') > s) & (pc.field('bbox', 'ymin') < n))
        t = segments().to_table(columns=['id', 'class', 'names', 'routes', 'connectors', 'geometry'],
                                filter=inside & (pc.field('subtype') == 'rail') & pc.field('class').isin(RAIL))
        pq.write_table(t, f + '.part')
        os.replace(f + '.part', f)
        print(f'  fetched railways {w:g},{s:g}: {t.num_rows} segments', flush=True)
    return pq.read_table(f)

def major_tile(ix, iy):
    """The motorways and trunk roads touching one big tile, cached."""
    f = os.path.join(cache, f'major_{ix}_{iy}.parquet')
    if not os.path.exists(f):
        w, s = ix * BIG, iy * BIG
        e, n = w + BIG, s + BIG
        inside = ((pc.field('bbox', 'xmax') > w) & (pc.field('bbox', 'xmin') < e)
                  & (pc.field('bbox', 'ymax') > s) & (pc.field('bbox', 'ymin') < n))
        t = segments().to_table(columns=['id', 'class', 'names', 'routes', 'connectors', 'geometry'],
                                filter=inside & (pc.field('subtype') == 'road') & pc.field('class').isin(MAJOR))
        pq.write_table(t, f + '.part')
        os.replace(f + '.part', f)
        print(f'  fetched main roads {w:g},{s:g}: {t.num_rows} segments', flush=True)
    return pq.read_table(f)

def metres(a, b):
    k = math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((a[0] - b[0]) * k, a[1] - b[1]) * 111_320

def cut(coords, cum, fa, fb):
    """The part of a line between two fractions of its length."""
    total = cum[-1]
    def at(fr):
        d = fr * total
        i = max(1, min(len(cum) - 1, int(np.searchsorted(cum, d))))
        span = cum[i] - cum[i - 1] or 1
        t = (d - cum[i - 1]) / span
        return (coords[i - 1][0] + t * (coords[i][0] - coords[i - 1][0]),
                coords[i - 1][1] + t * (coords[i][1] - coords[i - 1][1]))
    a, b = fa * total, fb * total
    return [at(fa)] + [c for c, d in zip(coords, cum) if a < d < b] + [at(fb)]

def foot_factor(r):
    f = FOOT[r['class']]
    name = ((r.get('names') or {}).get('primary') or '').split()
    if r.get('routes'):
        f *= ON_ROUTE
    elif 'Route' in name or 'Traverse' in name:
        f *= SCRAMBLE
    return f

def network(waypoints, by, stops):
    """The graph of roads (or trails) round one leg, cost in seconds or metres."""
    lons = [p[1] for p in waypoints]
    lats = [p[0] for p in waypoints]
    span = max(max(lons) - min(lons), max(lats) - min(lats))
    m = max(0.06 if by == 'foot' else 0.25, span * 0.2)
    w, e, s, n = min(lons) - m, max(lons) + m, min(lats) - m, max(lats) + m
    rows, seen = [], set()
    def take(t):
        for r in t.to_pylist():
            if r['id'] not in seen:
                seen.add(r['id'])
                rows.append(r)
    if by == 'rail':
        for ix in range(math.floor(w / BIG), math.floor(e / BIG) + 1):
            for iy in range(math.floor(s / BIG), math.floor(n / BIG) + 1):
                take(rail_tile(ix, iy))
    elif by == 'road' and span > LONG:
        for ix in range(math.floor(w / BIG), math.floor(e / BIG) + 1):
            for iy in range(math.floor(s / BIG), math.floor(n / BIG) + 1):
                take(major_tile(ix, iy))
        near = set()
        for lat, lon in waypoints:
            for ix in range(math.floor((lon - NEAR) / TILE), math.floor((lon + NEAR) / TILE) + 1):
                for iy in range(math.floor((lat - NEAR) / TILE), math.floor((lat + NEAR) / TILE) + 1):
                    near.add((ix, iy))
        for ix, iy in sorted(near):
            take(tile(ix, iy))
    else:
        for ix in range(math.floor(w / TILE), math.floor(e / TILE) + 1):
            for iy in range(math.floor(s / TILE), math.floor(n / TILE) + 1):
                take(tile(ix, iy))
    G = nx.Graph()
    for r in rows:
        cls = r['class']
        if by == 'foot':
            if cls not in FOOT:
                continue
        elif by == 'rail':
            if cls not in RAIL:
                continue
        else:
            speed = ROAD.get(cls) or LOCAL.get(cls)
            if not speed:
                continue
        conns = sorted(r['connectors'] or [], key=lambda c: c['at'])
        if len(conns) < 2:
            continue
        coords = list(shapely.from_wkb(r['geometry']).coords)
        if by == 'road' and cls in LOCAL and min(metres(coords[0], (p[1], p[0])) for p in stops) > LOCAL_KM * 1000:
            continue
        cum = np.concatenate([[0], np.cumsum([metres(a, b) for a, b in zip(coords, coords[1:])])])
        for a, b in zip(conns, conns[1:]):
            if b['at'] <= a['at']:
                continue
            part = cut(coords, cum, a['at'], b['at'])
            length = (b['at'] - a['at']) * cum[-1]
            wgt = length * foot_factor(r) if by == 'foot' else length if by == 'rail' else length / (speed / 3.6)
            u, v = a['connector_id'], b['connector_id']
            if u == v:
                continue
            old = G.get_edge_data(u, v)
            if old is None or wgt < old['w']:
                G.add_edge(u, v, w=wgt, coords=part, start=u, cls=cls)
            G.nodes[u]['xy'] = part[0]
            G.nodes[v]['xy'] = part[-1]
    # Two roads that end at the same point but were never joined in the data
    # (the Milford Road north of Te Anau is one) are joined here.
    at = {}
    for n, d in G.nodes(data=True):
        if 'xy' in d:
            at.setdefault((round(d['xy'][0], 6), round(d['xy'][1], 6)), []).append(n)
    for ns in at.values():
        for u, v in zip(ns, ns[1:]):
            if not G.has_edge(u, v):
                xy = G.nodes[u]['xy']
                G.add_edge(u, v, w=0, coords=[xy, xy], start=u, cls='join')
    return G

def snap(G, part, point, classes):
    """The nearest point on a road or trail of these classes, in the biggest
    connected part of the network, made a node by splitting that road there.
    (Junctions can be kilometres apart on a trail or a rural highway.)"""
    k = math.cos(math.radians(point[0]))
    edges = [(u, v) for u, v, d in G.edges(data=True) if d['cls'] in classes and u in part]
    lines = [LineString([(x * k, y) for x, y in G.edges[u, v]['coords']]) for u, v in edges]
    p = shapely.Point(point[1] * k, point[0])
    i = int(shapely.STRtree(lines).nearest(p))
    u, v = edges[i]
    line, d = lines[i], dict(G.edges[u, v])
    km = line.distance(p) * 111.32
    a, b = (u, v) if d['start'] == u else (v, u)
    at = line.project(p)
    if at <= 1e-9:
        return a, km
    if at >= line.length - 1e-9:
        return b, km
    back = lambda g: [(x / k, y) for x, y in g.coords]
    one, two = back(substring(line, 0, at)), back(substring(line, at, line.length))
    node = f'snap {point[0]},{point[1]}'
    frac = at / line.length
    # The road is replaced by its two halves, so a second point snapped to the
    # same road splits the half it falls on, and the two connect directly.
    G.remove_edge(u, v)
    G.add_edge(a, node, w=d['w'] * frac, coords=one, start=a, cls=d['cls'])
    G.add_edge(node, b, w=d['w'] * (1 - frac), coords=two, start=node, cls=d['cls'])
    G.nodes[node]['xy'] = one[-1]
    return node, km

def without_loops(seq):
    """Out and back to a via, or round a loop, comes off: each node once."""
    out, pos = [], {}
    for x in seq:
        if x in pos:
            for y in out[pos[x] + 1:]:
                del pos[y]
            del out[pos[x] + 1:]
        else:
            pos[x] = len(out)
            out.append(x)
    return out

def leg_path(a, b, by):
    waypoints = [[a['lat'], a['lon']], *b.get('via', []), [b['lat'], b['lon']]]
    stops = [waypoints[0], waypoints[-1]]
    G = network(waypoints, by, stops)
    anything = set(FOOT) if by == 'foot' else set(RAIL) if by == 'rail' else set(ROAD) | set(LOCAL)
    # The connected part of the network that runs closest to every waypoint:
    # usually the biggest, but not always (on the Haast Pass road a web of
    # farm roads over the divide outnumbers the one highway down the coast).
    def far(c):
        k = math.cos(math.radians(waypoints[0][0]))
        lines = [LineString([(x * k, y) for x, y in d['coords']]) for u, v, d in G.subgraph(c).edges(data=True)]
        if not lines:
            return math.inf
        tree = STRtree(lines)
        return max(lines[int(tree.nearest(shapely.Point(p[1] * k, p[0])))].distance(shapely.Point(p[1] * k, p[0])) for p in waypoints)
    part = min(sorted(nx.connected_components(G), key=len, reverse=True)[:8], key=far)
    nodes = []
    for i, p in enumerate(waypoints):
        end = i in (0, len(waypoints) - 1)
        node, km = snap(G, part, p, anything if end else (TRAILS if by == 'foot' else set(RAIL) if by == 'rail' else set(ROAD)))
        flag = '  <- far' if km > (0.3 if by == 'foot' else 1) else ''
        print(f'    {"stop" if end else "via "} {p[0]:.3f},{p[1]:.3f} -> {km:.2f} km off{flag}')
        nodes.append(node)
    seq = []
    for u, v in zip(nodes, nodes[1:]):
        part = nx.shortest_path(G, u, v, weight='w')
        seq += part if not seq else part[1:]
    seq = without_loops(seq)
    coords = [(a['lon'], a['lat'])]
    for u, v in zip(seq, seq[1:]):
        e = G.edges[u, v]
        c = e['coords'] if e['start'] == u else e['coords'][::-1]
        coords += c
    coords.append((b['lon'], b['lat']))
    km = sum(metres(p, q) for p, q in zip(coords, coords[1:])) / 1000
    return coords, km

def main():
    global cache
    slug = sys.argv[1]
    cache = sys.argv[2] if len(sys.argv) > 2 else cache
    os.makedirs(cache, exist_ok=True)
    text = open(os.path.join(root, 'src/content/entries', f'{slug}.md')).read()
    route = yaml.safe_load(text.split('---')[1])['route']

    # Simplify to what the map can show: a 3000th of the width of the stops it
    # is drawn with. A flight starts a new run of stops (a trip in parts: each
    # island has its own map), so an island's roads keep an island's detail.
    runs, run = [], []
    for i, s in enumerate(route):
        if i and s.get('by') == 'air':
            runs.append(run)
            run = []
        run.append(i)
    runs.append(run)
    def scale(idx):
        lats = [route[i]['lat'] for i in idx]
        lons = [route[i]['lon'] for i in idx]
        k = math.cos(math.radians((min(lats) + max(lats)) / 2))
        tol = max((max(lons) - min(lons)) * k / 3000, 0.00002)
        return k, tol, 5 if tol < 0.001 else 4
    scales = {i: scale(idx) for idx in runs for i in idx}

    legs, modes = [None], set()
    for i, (a, b) in enumerate(zip(route, route[1:]), 1):
        by = b.get('by', 'road')
        if by not in ('road', 'rail', 'foot'):
            legs.append(None)
            continue
        print(f'{a["place"]} -> {b["place"]} ({by})', flush=True)
        coords, km = leg_path(a, b, by)
        k0, tol, digits = scales[i]
        line = LineString([(x * k0, y) for x, y in coords]).simplify(tol)
        path = [[round(x / k0, digits), round(y, digits)] for x, y in line.coords]
        print(f'    {km:.0f} km, {len(path)} points')
        modes.add(by)
        legs.append({'by': by, 'from': [a['lat'], a['lon']], 'via': b.get('via', []), 'to': [b['lat'], b['lon']], 'path': path})

    what = ', '.join(x for x, m in (('roads', 'road'), ('railways', 'rail'), ('trails', 'foot')) if m in modes)
    what = ' and '.join(what.rsplit(', ', 1))
    out = {
        'source': 'Roads and trails from OpenStreetMap via Overture Maps (ODbL), routed by scripts/route.py',
        'credit': f'The route follows {what} © OpenStreetMap contributors.',
        'legs': legs,
    }
    dest = os.path.join(root, 'src/data/routes', f'{slug}.json')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    json.dump(out, open(dest, 'w'), separators=(',', ':'))
    print(f'wrote {dest}: {os.path.getsize(dest) // 1024} KB')

if __name__ == '__main__':
    main()
