"""Make a topographic relief image for a basemap: shaded relief, contours, glaciers.

    python3 scripts/relief.py <basemap.json> <out.png> <west> <south> <east> <north> [width]

- Elevation is the Copernicus DEM GLO-30 (30 m), read from its public S3
  bucket for the box only. Credit: Copernicus DEM, © DLR e.V. 2010-2014 and
  © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by
  the European Union and ESA.
- Glaciers come from OpenStreetMap via Overture Maps (ODbL).
- Contours every 100 m, heavier every 500 m.

The image is drawn in plain longitude and latitude, scaled so its pixels are
square on the map, and named in the basemap's `relief` with its box, so
TripMap can lay it under any view. Upload the PNG to R2 under `maps/` (it is
served resized like a photo) and set `relief.src` to its key.

Needs rasterio, numpy, matplotlib, pyarrow and shapely, used only here.
"""
import json, math, sys
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.merge import merge
from rasterio.windows import from_bounds
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.colors import LightSource
import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import shapely
from shapely.geometry import box

basemap, out = sys.argv[1], sys.argv[2]
w, s, e, n = map(float, sys.argv[3:7])
width = int(sys.argv[7]) if len(sys.argv) > 7 else 2400
k = math.cos(math.radians((s + n) / 2))
height = round(width * (n - s) / ((e - w) * k))

# Elevation: the 1-degree Copernicus tiles that cover the box, merged and read
# at the output size.
def tile(lat, lon):
    name = f'Copernicus_DSM_COG_10_{"N" if lat >= 0 else "S"}{abs(lat):02d}_00_{"E" if lon >= 0 else "W"}{abs(lon):03d}_00_DEM'
    return f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif'
srcs = [rasterio.open(tile(lat, lon))
        for lat in range(math.floor(s), math.ceil(n))
        for lon in range(math.floor(w), math.ceil(e))]
dem, transform = merge(srcs, bounds=(w, s, e, n))
dem = dem[0].astype('float32')
from scipy.ndimage import zoom, gaussian_filter
dem = zoom(dem, (height / dem.shape[0], width / dem.shape[1]), order=1)
cell = (e - w) / width * 111320 * k  # metres per pixel

# Glaciers.
fs = pafs.S3FileSystem(anonymous=True, region='us-west-2')
inside = ((pc.field('bbox', 'xmax') > w) & (pc.field('bbox', 'xmin') < e)
          & (pc.field('bbox', 'ymax') > s) & (pc.field('bbox', 'ymin') < n))
land = ds.dataset('overturemaps-us-west-2/release/2026-11-18.0/theme=base/type=land',
                  filesystem=fs, format='parquet')
ice = [shapely.from_wkb(r['geometry']) for r in
       land.to_table(columns=['geometry'], filter=inside & pc.field('class').isin(['glacier'])).to_pylist()]
ice = shapely.union_all([g for g in ice if g.geom_type in ('Polygon', 'MultiPolygon')]).intersection(box(w, s, e, n))

# Shaded relief, light from the northwest: the land grey of the other maps,
# a little darker the higher it is, shadowed on the slopes facing away.
ls = LightSource(azdeg=315, altdeg=40)
shade = ls.hillshade(dem, vert_exag=1.5, dx=cell, dy=cell)
low, high = np.array([0xf2, 0xf4, 0xf6]) / 255, np.array([0xdc, 0xe1, 0xe6]) / 255
t = np.clip((dem - 1200) / 1800, 0, 1)[..., None]
base = low * (1 - t) + high * t
flat = math.sin(math.radians(40))
rgb = np.clip(base * (1 + 0.62 * (shade[..., None] - flat)), 0, 0.97)

dpi = 100
fig = plt.figure(figsize=(width / dpi, height / dpi), dpi=dpi)
ax = fig.add_axes([0, 0, 1, 1]); ax.set_axis_off()
ax.imshow(rgb, extent=(w, e, s, n), origin='upper', interpolation='bilinear', aspect='auto')
# Glaciers in white, over the shading so the shape of the ice still reads.
polys = [ice] if ice.geom_type == 'Polygon' else list(getattr(ice, 'geoms', []))
for p in polys:
    if p.geom_type != 'Polygon': continue
    xs, ys = p.exterior.xy
    ax.fill(xs, ys, facecolor=(1, 1, 1, 0.72), edgecolor='#a9b3be', lw=0.5)
# Contours from a lightly smoothed surface, so they run clean at this scale.
smooth = gaussian_filter(dem, 1.2)
lon = np.linspace(w, e, width); lat = np.linspace(n, s, height)
lo, hi = math.floor(np.nanmin(smooth) / 100) * 100, math.ceil(np.nanmax(smooth) / 100) * 100
minor = [z for z in range(lo, hi + 1, 100) if z % 500]
major = [z for z in range(lo, hi + 1, 100) if z % 500 == 0]
ax.contour(lon, lat, smooth, levels=minor, colors='#7d8895', linewidths=0.4, alpha=0.35)
ax.contour(lon, lat, smooth, levels=major, colors='#5f6a77', linewidths=0.75, alpha=0.55)
ax.set_xlim(w, e); ax.set_ylim(s, n)
fig.savefig(out, dpi=dpi)
print(out, width, height, 'elevation', int(np.nanmin(dem)), int(np.nanmax(dem)), 'glaciers', len(polys))

b = json.load(open(basemap))
b['relief'] = {'src': b.get('relief', {}).get('src', ''), 'bounds': [w, s, e, n], 'width': width, 'height': height}
b['credit'] = "Relief from the Copernicus DEM, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA. Lakes, glaciers and roads © OpenStreetMap contributors."
json.dump(b, open(basemap, 'w'), separators=(',', ':'))
