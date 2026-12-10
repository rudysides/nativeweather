import { getAirQualityLevel, getAirQualityScale, getRangeIndex, useStorageString, useWeather } from '@/core';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { CardHeader } from '../common/CardHeader';
import { Pressable } from '../common/Pressable';
import { Skeleton } from '../common/Skeleton';
import { Text } from '../common/Text';
import { AirQualityIcon } from '../icons/main/AirQualityIcon';
import { levelTextClass } from '../../utils/mappings/levelClasses';
import { ScaleBar } from '../weather/ScaleBar';
import { isPollutant, pollutants } from './pollutants';

const scaleTypes = { euaqi: 'eu-aqi', usaqi: 'us-aqi' } as const;

interface AirQualityCardProps {
	onPress: () => void;
}

export const AirQualityCard = ({ onPress }: AirQualityCardProps) => {
	const { t } = useTranslate('weather');
	const current = useWeather((state) => state.airQualityData?.current);
	const [currentAQI] = useStorageString('currentAQI');

	if (!current) return <Skeleton fill className="min-h-44.5" />;

	const index = isPollutant(currentAQI) ? currentAQI : currentAQI === 'EU' ? 'euaqi' : 'usaqi';
	const { itemKey, label, levelKey, units, value: getValue } = pollutants[index];
	const value = getValue(current);
	const { bounds } = getAirQualityScale(index);
	const band = getRangeIndex(value, bounds);
	const scaleType = index === 'euaqi' || index === 'usaqi' ? scaleTypes[index] : index;
	const position = value / (bounds.at(-1) ?? 1);

	return (
		<Pressable onPress={onPress} className="w-full grow justify-between rounded-3xl border border-hairline p-4">
			<View className="gap-2">
				<CardHeader icon={<AirQualityIcon />} header={t('airquality.title')} />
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
						className={clsx('font-medium', levelTextClass[getAirQualityLevel(index, value)])}
						numberOfLines={1}
					>
						{t(`${levelKey}.${band}`)}
					</Text>
				</View>
			</View>
			<View className="grow justify-end gap-4 pt-4 md:gap-2 md:pt-2">
				<View className="grow">
					<ScaleBar type={scaleType} label={t('airquality.title')} position={position} />
				</View>
				<Text type="body" className="leading-5" numberOfLines={1}>
					{index === 'o3' ? t(`airquality.item.${itemKey}`) : label}
				</Text>
			</View>
		</Pressable>
	);
};
