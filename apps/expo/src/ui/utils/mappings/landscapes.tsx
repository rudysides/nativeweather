import { getLandscapeKey } from '@/core';
import type { LandscapeKey } from '@/core';
import type { ComponentType } from 'react';
import { ClearDayLandscape } from '../../components/landscapes/clear/ClearDay';
import { ClearNightLandscape } from '../../components/landscapes/clear/ClearNight';
import { FogDayLandscape } from '../../components/landscapes/fog/FogDay';
import { FogNightLandscape } from '../../components/landscapes/fog/FogNight';
import { LandscapeWrapper } from '../../components/landscapes/LandscapeWrapper';
import { OvercastDayLandscape } from '../../components/landscapes/overcast/OvercastDay';
import { OvercastNightLandscape } from '../../components/landscapes/overcast/OvercastNight';
import { PartCloudsDayLandscape } from '../../components/landscapes/partclouds/PartCloudsDay';
import { PartCloudsNightLandscape } from '../../components/landscapes/partclouds/PartCloudsNight';
import { RainDayLandscape } from '../../components/landscapes/rain/RainDay';
import { RainNightLandscape } from '../../components/landscapes/rain/RainNight';
import { SnowLandscape } from '../../components/landscapes/snow/Snow';
import { ThunderDayLandscape } from '../../components/landscapes/thunder/ThunderDay';
import { ThunderNightLandscape } from '../../components/landscapes/thunder/ThunderNight';

interface LandscapeProps {
	isDay: 0 | 1;
}

type Landscape = ComponentType<LandscapeProps>;

const landscapes: Record<LandscapeKey, [Landscape, Landscape]> = {
	clear: [ClearDayLandscape, ClearNightLandscape],
	partclouds: [PartCloudsDayLandscape, PartCloudsNightLandscape],
	cloudy: [PartCloudsDayLandscape, PartCloudsNightLandscape],
	overcast: [OvercastDayLandscape, OvercastNightLandscape],
	fog: [FogDayLandscape, FogNightLandscape],
	rain: [RainDayLandscape, RainNightLandscape],
	snow: [SnowLandscape, SnowLandscape],
	thunder: [ThunderDayLandscape, ThunderNightLandscape],
};

interface WeatherLandscapeProps {
	code: number;
	isDay: 0 | 1;
	width?: number;
	height?: number;
}

export const WeatherLandscape = ({ code, isDay, width, height }: WeatherLandscapeProps) => {
	const variants = landscapes[getLandscapeKey(code) ?? 'overcast'];
	const Landscape = isDay === 1 ? variants[0] : variants[1];

	return (
		<LandscapeWrapper width={width} height={height}>
			<Landscape isDay={isDay} />
		</LandscapeWrapper>
	);
};
