import type { LandscapeKey } from '@/core';
import { G, Path, Rect } from 'react-native-svg';
import { getLandscapeColor, getLandscapeHills } from '../../utils/mappings/landscapeColors';

type Tone =
	| 'hill'
	| 'foreground'
	| 'shade'
	| 'leafLight'
	| 'leafGold'
	| 'leafDeep'
	| 'leafDark'
	| 'pineBack'
	| 'pineFront'
	| 'bush'
	| 'edgeLeaf';

interface Layer {
	tone: Tone;
	d: string;
}

const minX = -300;
const maxX = 900;
const bottom = 760;
const treeScale = 0.72;
const crownTones: Tone[] = ['leafLight', 'leafGold', 'leafDeep', 'leafDark'];

const round = (value: number) => value.toFixed(1);

const random = (seed: number) => {
	const state = { seed };
	return () => {
		state.seed = (state.seed * 1664525 + 1013904223) >>> 0;
		return state.seed / 4294967296;
	};
};

const ridge = (base: number, amplitude: number, seed: number, stretch = 1) => {
	const next = random(seed);
	const phases = [next() * 7, next() * 7, next() * 7];
	const heightAt = (x: number) =>
		base -
		amplitude *
			(0.6 * Math.sin(x / (170 * stretch) + phases[0]) +
				0.3 * Math.sin(x / (70 * stretch) + phases[1]) +
				0.1 * Math.sin(x / (29 * stretch) + phases[2]));
	const points = Array.from({ length: 121 }, (_, index) => minX + index * 10)
		.map((x) => `L${x},${round(heightAt(x))}`)
		.join('');

	return { d: `M${minX},${bottom}${points}L${maxX},${bottom}Z`, heightAt };
};

const circle = (x: number, y: number, radius: number) =>
	`M${round(x - radius)},${round(y)}a${round(radius)},${round(radius)} 0 1,0 ${round(radius * 2)},0a${round(radius)},${round(radius)} 0 1,0 ${round(-radius * 2)},0Z`;

const trunk = (x: number, y: number, radius: number) =>
	`M${round(x - radius * 0.12)},${round(y - radius * 1.2)}h${round(radius * 0.24)}v${round(radius * 1.3)}h${round(-radius * 0.24)}Z`;

const crown = (x: number, y: number, radius: number) =>
	circle(x, y - radius * 1.5, radius) +
	circle(x - radius * 0.55, y - radius * 1.15, radius * 0.7) +
	circle(x + radius * 0.55, y - radius * 1.15, radius * 0.7);

const conifer = (x: number, y: number, height: number) => {
	const width = height * 0.38;
	const points = [
		[x, y - height],
		[x + width * 0.7, y - height * 0.45],
		[x + width * 0.35, y - height * 0.48],
		[x + width, y],
		[x - width, y],
		[x - width * 0.35, y - height * 0.48],
		[x - width * 0.7, y - height * 0.45],
	];

	return `M${points.map(([pointX, pointY]) => `${round(pointX)},${round(pointY)}`).join('L')}Z`;
};

const forest = ridge(622, 8, 82);
const foreground = ridge(694, 8, 83, 1.4);
const next = random(81);

const treeRow = (offset: number, start: number, pineTone: Tone): Layer[] => {
	const trunks: string[] = [];
	const crowns: string[][] = [[], [], [], []];
	const pines: string[] = [];
	const cursor = { x: minX + start };
	while (cursor.x < maxX) {
		const y = forest.heightAt(cursor.x) + offset * treeScale;
		if (next() < 0.45) {
			pines.push(conifer(cursor.x, y, (22 + next() * 22) * treeScale));
		} else {
			const radius = (9 + next() * 6) * treeScale;
			trunks.push(trunk(cursor.x, y, radius));
			crowns[Math.floor(next() * 4)].push(crown(cursor.x, y, radius));
		}
		cursor.x += (11 + next() * 12) * treeScale;
	}

	return [
		{ tone: 'shade', d: trunks.join('') },
		...crowns.map((shapes, index) => ({ tone: crownTones[index], d: shapes.join('') })),
		{ tone: pineTone, d: pines.join('') },
	];
};

const bushes = [
	[150, 7],
	[176, 5],
	[470, 6],
]
	.map(
		([x, radius]) =>
			circle(x, forest.heightAt(x) + 26, radius) + circle(x + radius, forest.heightAt(x) + 28, radius * 0.75)
	)
	.join('');

const edgeTrees = [
	[-70, 24],
	[660, 26],
];

const edgePines = [
	[-20, 52],
	[0, 40],
	[610, 46],
	[720, 64],
];

const layers: Layer[] = [
	{ tone: 'hill', d: forest.d },
	...treeRow(4, 0, 'pineBack'),
	...treeRow(15, 7, 'pineFront'),
	{ tone: 'foreground', d: foreground.d },
	{ tone: 'bush', d: bushes },
	{ tone: 'shade', d: edgeTrees.map(([x, radius]) => trunk(x, foreground.heightAt(x) + 6, radius)).join('') },
	{ tone: 'edgeLeaf', d: edgeTrees.map(([x, radius]) => crown(x, foreground.heightAt(x) + 6, radius)).join('') },
	{ tone: 'shade', d: edgePines.map(([x, height]) => conifer(x, foreground.heightAt(x) + 6, height)).join('') },
];

const channels = (color: string) => [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));

const mix = (from: string, to: string, amount: number) => {
	const target = channels(to);

	return `#${channels(from)
		.map((value, index) =>
			Math.round(value + (target[index] - value) * amount)
				.toString(16)
				.padStart(2, '0')
		)
		.join('')}`;
};

interface ForestLandscapeProps {
	landscape: LandscapeKey;
	isDay: 0 | 1;
}

export const ForestLandscape = ({ landscape, isDay }: ForestLandscapeProps) => {
	const hills = getLandscapeHills(landscape, isDay);
	const isDaytime = isDay === 1;
	const shade = mix(hills.foreground, '#000000', isDaytime ? 0.2 : 0.3);
	const tones: Record<Tone, string> = {
		hill: hills.hill,
		foreground: hills.foreground,
		shade,
		leafLight: mix(hills.hill, shade, isDaytime ? 0.35 : 0.4),
		leafGold: isDaytime ? mix(hills.hill, '#C9B24A', 0.4) : mix(hills.hill, shade, 0.4),
		leafDeep: isDaytime ? mix(hills.hill, '#2E6B3A', 0.45) : mix(hills.hill, shade, 0.7),
		leafDark: mix(hills.hill, shade, isDaytime ? 0.6 : 0.7),
		pineBack: mix(hills.hill, shade, 0.5),
		pineFront: mix(hills.hill, shade, 0.85),
		bush: mix(hills.hill, shade, 0.45),
		edgeLeaf: mix(hills.foreground, shade, 0.55),
	};

	return (
		<>
			<Rect width={600} height={710} fill={getLandscapeColor(landscape, isDay)} />
			<G transform="translate(150 -20) scale(0.5 1)">
				{layers.map((layer, index) => (
					<Path key={index} d={layer.d} fill={tones[layer.tone]} />
				))}
			</G>
		</>
	);
};
