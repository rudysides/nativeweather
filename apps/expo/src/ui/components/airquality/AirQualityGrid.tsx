import { getAirQualityLevel, getAirQualityScale, getRangeIndex, useWeather } from '@/core';
import type { Pollutant } from '@/core';
import type { OpenMeteoAQI } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { CardHeader } from '../common/CardHeader';
import { Pressable } from '../common/Pressable';
import { Text } from '../common/Text';
import { levelTextClass } from '../../utils/mappings/levelClasses';
import { pollutantIds, pollutants } from './pollutants';

interface PollutantTileProps {
	id: Pollutant;
	current: OpenMeteoAQI['current'];
	onOpen: (pollutant: Pollutant) => void;
}

const PollutantTile = ({ id, current, onOpen }: PollutantTileProps) => {
	const { t } = useTranslate('weather');
	const { label, itemKey, units, levelKey, value: getValue } = pollutants[id];
	const value = getValue(current);
	const band = getRangeIndex(value, getAirQualityScale(id).bounds);

	return (
		<Pressable
			onPress={() => onOpen(id)}
			className="aspect-square grow basis-[40%] justify-between rounded-3xl border border-hairline p-4 md:basis-[28%]"
		>
			<View className="min-w-0 gap-2">
				<CardHeader header={label} />
				<View>
					<Text type="data" numberOfLines={1}>
						{value}
						{units && (
							<Text type="body" className="font-normal">
								{units}
							</Text>
						)}
					</Text>
					<Text
						type="body"
						className={clsx('font-medium', levelTextClass[getAirQualityLevel(id, value)])}
						numberOfLines={1}
					>
						{t(`${levelKey}.${band}`)}
					</Text>
				</View>
			</View>
			<Text type="body" numberOfLines={1}>
				{t(`airquality.item.${itemKey}`)}
			</Text>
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
