import { extractCity, useLocalWeather } from '@/core';
import type { LocalWeatherErrorKind } from '@/core';
import type { City } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';
import { CardSkeleton } from '../common/CardSkeleton';
import { RoundView } from '../common/RoundView';
import { Text } from '../common/Text';
import { CityWeatherCard, cityCardGrid } from './CityWeatherCard';

interface LocalWeatherErrorProps {
	error: LocalWeatherErrorKind;
}

const LocalWeatherError = ({ error }: LocalWeatherErrorProps) => {
	const { t } = useTranslate('weather');

	return (
		<RoundView className="min-h-[134px] justify-center gap-2 p-4">
			<Text type="body" className="text-center font-semibold text-system-red">
				{t(`localweather.error.${error}.title`)}
			</Text>
			<Text type="body" className="text-center">
				{t(`localweather.error.${error}.message`)}
			</Text>
		</RoundView>
	);
};

interface LocalWeatherProps {
	error: LocalWeatherErrorKind | null;
	onOpen: (city: City) => void;
	gridClassName?: string;
}

export const LocalWeather = ({ error, onOpen, gridClassName = cityCardGrid }: LocalWeatherProps) => {
	const weather = useLocalWeather((state) => state.weatherData);
	const city = weather && extractCity(weather);

	if (error) {
		return (
			<View className={gridClassName}>
				<LocalWeatherError error={error} />
			</View>
		);
	}

	return (
		<View className={gridClassName}>
			{weather && city ? (
				<CityWeatherCard name={city.name} region={city.region} weather={weather} onPress={() => onOpen(city)} />
			) : (
				<CardSkeleton />
			)}
		</View>
	);
};
