import type { LandscapeKey } from '@/core';

const landscapeColors: Record<LandscapeKey, [string, string]> = {
	clear: ['#49AADF', '#1A3861'],
	partclouds: ['#54A0C9', '#224067'],
	cloudy: ['#54A0C9', '#224067'],
	overcast: ['#7695A7', '#364E63'],
	fog: ['#92B1BF', '#3D5C71'],
	rain: ['#567D99', '#283F58'],
	snow: ['#6496B4', '#263B58'],
	thunder: ['#43607F', '#1D314E'],
};

const fallback: [string, string] = ['#6B7280', '#374151'];

export const getLandscapeColor = (key: LandscapeKey | null, isDay: 0 | 1) =>
	(key ? landscapeColors[key] : fallback)[isDay === 1 ? 0 : 1];

interface HillColors {
	hill: string;
	foreground: string;
}

const sunnyHills: [HillColors, HillColors] = [
	{ hill: '#7DB835', foreground: '#6BA92E' },
	{ hill: '#0A1B3F', foreground: '#051032' },
];

const grayHills: [HillColors, HillColors] = [
	{ hill: '#699E40', foreground: '#609249' },
	{ hill: '#152F49', foreground: '#132C44' },
];

const snowyHills: [HillColors, HillColors] = [
	{ hill: '#5080A1', foreground: '#487896' },
	{ hill: '#1E334F', foreground: '#172B46' },
];

const landscapeHills: Record<LandscapeKey, [HillColors, HillColors]> = {
	clear: sunnyHills,
	partclouds: sunnyHills,
	cloudy: sunnyHills,
	overcast: grayHills,
	fog: grayHills,
	rain: grayHills,
	snow: snowyHills,
	thunder: grayHills,
};

export const getLandscapeHills = (key: LandscapeKey, isDay: 0 | 1) => landscapeHills[key][isDay === 1 ? 0 : 1];
