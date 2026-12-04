import { getAirQualityLevel, useWeather } from '@/core';
import type { Pollutant } from '@/core';
import type { OpenMeteoAQI } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { Pressable } from '../common/Pressable';
import { Text } from '../common/Text';
import { levelBgClass } from '../../utils/mappings/levelClasses';
import { pollutantIds, pollutants } from './pollutants';

interface PollutantTileProps {
	id: Pollutant;
	current: OpenMeteoAQI['current'];
	onOpen: (pollutant: Pollutant) => void;
}

const PollutantTile = ({ id, current, onOpen }: PollutantTileProps) => {
	const { t } = useTranslate('weather');
	const { label, itemKey, units, value: getValue } = pollutants[id];
	const value = getValue(current);
	const valueLabel = `${value}${units}`;
	const dotClassName = clsx('h-2.5 w-2.5 rounded-full', levelBgClass[getAirQualityLevel(id, value)]);

	return (
		<Pressable
			onPress={() => onOpen(id)}
			className="aspect-square grow basis-[40%] justify-between rounded-3xl border border-hairline p-4 md:basis-[28%]"
		>
			<View>
				<Text type="title">{label}</Text>
				<Text type="caption" className="opacity-70">
					{t(`airquality.item.${itemKey}`)}
				</Text>
			</View>
			<View className="flex-row items-center justify-end gap-2">
				<Text type="data">{valueLabel}</Text>
				<View className={dotClassName} />
			</View>
		</Pressable>
	);
};

interface AirQualityGridProps {
	onOpen: (pollutant: Pollutant) => void;
}

export const AirQualityGrid = ({ onOpen }: AirQualityGridProps) => {
	const current = useWeather((state) => state.airQualityData?.current);

	if (!current) return null;

	return (
		<View className="w-full flex-row flex-wrap gap-4">
			{pollutantIds.map((id) => (
				<PollutantTile key={id} id={id} current={current} onOpen={onOpen} />
			))}
		</View>
	);
};
