import { getLandscapeKey } from '@/core';
import { ForestLandscape } from '../../components/landscapes/ForestLandscape';
import { LandscapeWrapper } from '../../components/landscapes/LandscapeWrapper';

interface WeatherLandscapeProps {
	code: number;
	isDay: 0 | 1;
}

export const WeatherLandscape = ({ code, isDay }: WeatherLandscapeProps) => (
	<LandscapeWrapper>
		<ForestLandscape landscape={getLandscapeKey(code) ?? 'overcast'} isDay={isDay} />
	</LandscapeWrapper>
);
