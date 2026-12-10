import { formatTemperature, getSmartSummary, getSummaryStats, useStorageString, useWeather } from '@/core';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';
import { useCssColor } from '../../utils/useCssColors';
import { CardHeader } from '../common/CardHeader';
import { RoundView } from '../common/RoundView';
import { Separator } from '../common/Separator';
import { Text } from '../common/Text';
import type { LucideIcon } from '../icons/lucide';
import { Sun, Thermometer } from '../icons/lucide';
import { SmartSummaryIcon } from '../icons/main/SmartSummaryIcon';

interface StatProps {
	icon: LucideIcon;
	color: string;
	label: string;
}

const Stat = ({ icon: Icon, color, label }: StatProps) => {
	const iconColor = useCssColor(`--color-${color}`);

	return (
		<View className="grow flex-row items-center justify-center gap-1.5">
			<Icon size={20} color={iconColor} fill={iconColor} />
			<Text type="body">{label}</Text>
		</View>
	);
};

const getFeelsLikeColor = (celsius: number) => {
	if (celsius >= 32) return 'system-red';
	if (celsius >= 25) return 'system-orange';
	if (celsius >= 15) return 'system-green';
	if (celsius > 5) return 'system-teal';
	return 'chart-blue';
};

interface SmartSummaryProps {
	dayIndex?: number;
}

export const SmartSummary = ({ dayIndex = 0 }: SmartSummaryProps) => {
	const { t } = useTranslate('summary');
	const weatherData = useWeather((state) => state.weatherData);
	const airQuality = useWeather((state) => state.airQualityData?.current);
	const [currentTemp] = useStorageString('currentTemp');
	const [currentUnits] = useStorageString('currentUnits');
	const [currentAQI] = useStorageString('currentAQI');
	const day = weatherData?.forecast.forecastday[dayIndex];

	if (!weatherData || !day) return null;

	const summary = getSmartSummary({
		day,
		airQuality: dayIndex === 0 ? airQuality : null,
		currentTemp,
		currentUnits,
		currentAQI,
	});
	const text = summary.map(({ key, params }) => t(key, params)).join(' ');
	const stats = getSummaryStats(day);

	return (
		<RoundView className="w-full gap-3 p-4">
			<View className="gap-2.5">
				<CardHeader icon={<SmartSummaryIcon />} header={t('title')} />
				<Text type="body">{text}</Text>
			</View>
			{stats && <Separator />}
			{stats && (
				<View className="flex-row flex-wrap gap-2">
					<Stat
						icon={Thermometer}
						color={getFeelsLikeColor(stats.feelsLike.feelsLikeC)}
						label={t('stat_feels', {
							temp: formatTemperature({
								celsius: stats.feelsLike.feelsLikeC,
								fahrenheit: stats.feelsLike.feelsLikeF,
								currentTemp,
							}),
						})}
					/>
					<Stat icon={Sun} color="metric-sun" label={t('stat_sun', { hours: stats.sunHours })} />
				</View>
			)}
		</RoundView>
	);
};
