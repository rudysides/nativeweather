import { formatTemperature, formatWeekday, getConditionLabelKey, useStorageString, useWeather } from '@/core';
import type { NormalizedData } from '@nativeweather/types';
import { useTolgee, useTranslate } from '@tolgee/react';
import { StyleSheet, View } from 'react-native';
import { CardHeader } from '../../common/CardHeader';
import { Pressable } from '../../common/Pressable';
import { RoundView } from '../../common/RoundView';
import { Text } from '../../common/Text';
import { CalendarIcon } from '../../icons/main/CalendarIcon';
import { WeatherIcon } from '../../../utils/mappings/weatherIcons';

type ForecastDay = NormalizedData['forecast']['forecastday'][number];

const dividerStyle = { borderBottomWidth: StyleSheet.hairlineWidth };

interface DayRowProps {
	forecastDay: ForecastDay;
	index: number;
	isLast: boolean;
	onSelectDay: (dayIndex: number) => void;
}

const DayRow = ({ forecastDay, index, isLast, onSelectDay }: DayRowProps) => {
	const { t } = useTranslate('weather');
	const language = useTolgee(['language']).getLanguage() ?? 'en-US';
	const [currentTemp] = useStorageString('currentTemp');
	const { date, day } = forecastDay;
	const weekday = index === 0 ? t('dailyforecast.today') : formatWeekday(date, language);
	const condition = t(getConditionLabelKey(day.condition.code, 1)).toLowerCase();
	const minTemperature = formatTemperature({ celsius: day.minTempC, fahrenheit: day.minTempF, currentTemp });
	const maxTemperature = formatTemperature({ celsius: day.maxTempC, fahrenheit: day.maxTempF, currentTemp });
	const rowStyle = isLast ? undefined : dividerStyle;

	return (
		<Pressable onPress={() => onSelectDay(index)} className="px-4">
			<View className="w-full flex-row items-center justify-between border-separator py-2" style={rowStyle}>
				<Text type="body" className="w-14 font-semibold" numberOfLines={1}>
					{weekday}
				</Text>
				<Text type="caption" className="flex-1 text-center">
					{condition}
				</Text>
				<View className="flex-row items-center">
					<Text type="body" className="w-10 text-center">
						{minTemperature}
					</Text>
					<View className="items-center justify-center">
						<WeatherIcon code={day.condition.code} isDay={1} size={35} strokeWidth={StyleSheet.hairlineWidth} />
					</View>
					<Text type="body" className="w-10 text-center font-semibold">
						{maxTemperature}
					</Text>
				</View>
			</View>
		</Pressable>
	);
};

interface DailyForecastProps {
	onSelectDay: (dayIndex: number) => void;
}

export const DailyForecast = ({ onSelectDay }: DailyForecastProps) => {
	const { t } = useTranslate('weather');
	const weatherData = useWeather((state) => state.weatherData);

	if (!weatherData) return null;

	const days = weatherData.forecast.forecastday.slice(0, 7);

	return (
		<RoundView>
			<CardHeader icon={<CalendarIcon />} header={t('dailyforecast.title')} className="mb-1 px-4 pt-4" />
			{days.map((forecastDay, index) => (
				<DayRow
					key={forecastDay.date}
					forecastDay={forecastDay}
					index={index}
					isLast={index === days.length - 1}
					onSelectDay={onSelectDay}
				/>
			))}
		</RoundView>
	);
};
