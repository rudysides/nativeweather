import { getSmartSummary, useStorageString, useWeather } from '@/core';
import { useTranslate } from '@tolgee/react';
import { CardHeader } from '../common/CardHeader';
import { RoundView } from '../common/RoundView';
import { Text } from '../common/Text';
import { SmartSummaryIcon } from '../icons/main/SmartSummaryIcon';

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

	if (!day) return null;

	const summary = getSmartSummary({
		day,
		airQuality: dayIndex === 0 ? airQuality : null,
		currentTemp,
		currentUnits,
		currentAQI,
	});
	const text = summary.map(({ key, params }) => t(key, params)).join(' ');

	return (
		<RoundView className="w-full gap-2 p-4">
			<CardHeader icon={<SmartSummaryIcon />} header={t('title')} />
			<Text type="body">{text}</Text>
		</RoundView>
	);
};
