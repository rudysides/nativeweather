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
import { pollutants } from './pollutants';

const scaleMax = { euaqi: 100, usaqi: 300 };

interface AirQualityCardProps {
	onPress: () => void;
}

export const AirQualityCard = ({ onPress }: AirQualityCardProps) => {
	const { t } = useTranslate('weather');
	const current = useWeather((state) => state.airQualityData?.current);
	const [currentAQI] = useStorageString('currentAQI');

	if (!current) return <Skeleton className="h-32" />;

	const index = currentAQI === 'EU' ? 'euaqi' : 'usaqi';
	const { label, levelKey, value: getValue } = pollutants[index];
	const value = getValue(current);
	const band = getRangeIndex(value, getAirQualityScale(index).bounds);
	const scaleType = index === 'euaqi' ? 'eu-aqi' : 'us-aqi';
	const position = value / scaleMax[index];

	return (
		<Pressable onPress={onPress} className="w-full grow justify-between rounded-3xl border border-hairline p-4">
			<View className="gap-3">
				<CardHeader icon={<AirQualityIcon />} header={t('airquality.title')} />
				<View>
					<Text type="data" numberOfLines={1}>
						{value}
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
			<View className="grow pt-3">
				<ScaleBar type={scaleType} label={t('airquality.title')} position={position} />
				<Text type="body" className="mt-3">
					{label}
				</Text>
			</View>
		</Pressable>
	);
};
