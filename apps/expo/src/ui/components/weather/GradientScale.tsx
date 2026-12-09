import { getAirQualityScale } from '@/core';
import type { AirQualityLevel } from '@/core';
import { useId } from 'react';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export type GradientScaleType = 'eu-aqi' | 'us-aqi' | 'uv' | 'pm25' | 'pm10' | 'o3' | 'no2';

const levelColors: Record<AirQualityLevel, string> = {
	good: '#4FF0E6',
	fair: '#009900',
	moderate: '#FFC100',
	sensitive: '#FF6F01',
	unhealthy: '#FF0101',
	'very-unhealthy': '#9A0199',
	hazardous: '#84212F',
};

const evenStops = (colors: string[]) => colors.map((color, index) => ({ color, offset: `${index * 10}%` }));

const pollutantStops = (pollutant: 'pm25' | 'pm10' | 'o3' | 'no2') => {
	const { levels, bounds } = getAirQualityScale(pollutant);
	const max = bounds.at(-1) ?? 1;

	return levels.map((level, index) => {
		const upper = bounds[index];
		const center = upper === undefined ? max : ((bounds[index - 1] ?? 0) + upper) / 2;

		return { color: levelColors[level], offset: `${(center / max) * 100}%` };
	});
};

const scaleStops: Record<GradientScaleType, { color: string; offset: string }[]> = {
	'eu-aqi': evenStops([
		'#4FF0E6',
		'#50F0E6',
		'#3BDAAC',
		'#0BA41D',
		'#80AD01',
		'#FFB600',
		'#FF8401',
		'#FF5A01',
		'#FF0101',
		'#CD014D',
		'#990099',
	]),
	'us-aqi': evenStops([
		'#009900',
		'#80AD01',
		'#FFC100',
		'#FF9801',
		'#FF6F01',
		'#FF3700',
		'#FF0101',
		'#DB0136',
		'#9A0199',
		'#8F1064',
		'#84212F',
	]),
	uv: evenStops([
		'#01FF01',
		'#5DF500',
		'#BCEB01',
		'#FFBB01',
		'#FF8A01',
		'#FF5B00',
		'#FF0100',
		'#E60143',
		'#D0007B',
		'#B700BC',
		'#9E00FF',
	]),
	pm25: pollutantStops('pm25'),
	pm10: pollutantStops('pm10'),
	o3: pollutantStops('o3'),
	no2: pollutantStops('no2'),
};

interface GradientScaleProps {
	type: GradientScaleType;
	label: string;
}

export const GradientScale = ({ type, label }: GradientScaleProps) => {
	const gradientId = useId().replace(/:/g, '');
	const fill = `url(#${gradientId})`;
	const stops = scaleStops[type];

	return (
		<Svg width="100%" height="4" viewBox="0 0 100 4" preserveAspectRatio="none" accessibilityLabel={label}>
			<Defs>
				<LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
					{stops.map(({ color, offset }) => (
						<Stop key={color} offset={offset} stopColor={color} />
					))}
				</LinearGradient>
			</Defs>
			<Rect width="100%" height="100%" fill={fill} />
		</Svg>
	);
};
