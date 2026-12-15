import type { Hike } from '../components/HikeMap.astro';

// The corner of the map our walks leave most empty, for the trip's small map.
export const emptiest = (hike: Hike) => {
	const [w, s, e, n] = hike.box;
	const at = (lon: number, lat: number) => [(lon - w) / (e - w), (n - lat) / (n - s)];
	// The walks, and the names, which run out to the right of their place.
	const pts = [
		...hike.walks.flatMap((wk) => wk.path).map(([lon, lat]) => at(lon, lat)),
		...hike.labels.flatMap((l) => [0, 0.08, 0.16].map((dx) => at(l.lon, l.lat)).map(([x, y], i) => [x + i * 0.08, y])),
	];
	const corners = { tr: [1, 0], tl: [0, 0], br: [1, 1], bl: [0, 1] } as const;
	const count = (c: readonly [number, number]) => pts.filter(([x, y]) => Math.abs(x - c[0]) < 0.44 && Math.abs(y - c[1]) < 0.4).length;
	return (Object.keys(corners) as (keyof typeof corners)[]).reduce((a, b) => (count(corners[b]) < count(corners[a]) ? b : a));
};
