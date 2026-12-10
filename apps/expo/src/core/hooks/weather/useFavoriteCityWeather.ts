import { fetchWeather } from '@nativeweather/api';
import {
	getFavoriteCities,
	isSameCity,
	removeFavoriteCity,
	reorderFavoriteCities,
} from '../../database/crudMMKVService';
import { useFavoriteCitiesValue, useStorageBoolean } from '../../database/useStorage';
import type { City, CityCard } from '@nativeweather/types';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocalWeather } from './weatherStore';

export interface FavoriteCity {
	city: City;
	weather: CityCard;
}

interface RefreshFavoritesProps {
	showLoading?: boolean;
	onSettled?: () => void;
}

interface UseFavoriteCityWeatherProps {
	refresh?: boolean;
}

export const useFavoriteCityWeather = ({ refresh = false }: UseFavoriteCityWeatherProps = {}) => {
	const favoriteCitiesValue = useFavoriteCitiesValue();
	const [showLocalWeather] = useStorageBoolean('showLocalWeather');
	const [favoritesData, setFavoritesData] = useState<FavoriteCity[]>([]);
	const [loading, setLoading] = useState(refresh);
	const refreshAbortRef = useRef<AbortController | null>(null);

	const refreshFavoriteCities = useCallback(
		async ({ showLoading = true, onSettled }: RefreshFavoritesProps = {}) => {
			refreshAbortRef.current?.abort();
			const controller = new AbortController();
			refreshAbortRef.current = controller;
			if (showLoading) setLoading(true);

			try {
				const cities = getFavoriteCities();
				const localWeatherData = useLocalWeather.getState().weatherData;
				const localWeather =
					showLocalWeather && localWeatherData
						? await fetchWeather([localWeatherData.location.lat, localWeatherData.location.lon], {
								signal: controller.signal,
							})
						: undefined;
				if (controller.signal.aborted) return;
				if (localWeather) await useLocalWeather.getState().setWeatherData(localWeather);
				if (controller.signal.aborted) return;

				const localRefreshFailed = localWeather === null;

				const results = await Promise.all(
					cities.map(async (city) => {
						const weatherData = await fetchWeather(`${city.name}, ${city.region}, ${city.country}`, {
							signal: controller.signal,
						});
						return weatherData ? { city, weather: weatherData } : null;
					})
				);
				if (controller.signal.aborted) return;

				const hasError = localRefreshFailed || results.some((result) => !result);

				setFavoritesData(results.filter((result) => result !== null));
				return { hasError, hasFavorites: cities.length > 0 };
			} finally {
				if (refreshAbortRef.current === controller) {
					onSettled?.();
					setLoading(false);
				}
			}
		},
		[showLocalWeather]
	);

	const handleRemoveCity = (city: City) => {
		setFavoritesData((previous) => previous.filter((item) => !isSameCity(item.city, city)));
		return removeFavoriteCity(city);
	};

	const handleReorder = (data: FavoriteCity[]) => {
		setFavoritesData(data);
		reorderFavoriteCities(data.map(({ city }) => city));
	};

	useEffect(() => {
		if (!refresh || favoriteCitiesValue === undefined) return;
		const timeout = setTimeout(() => void refreshFavoriteCities({ showLoading: false }), 0);
		return () => clearTimeout(timeout);
	}, [favoriteCitiesValue, refresh, refreshFavoriteCities]);

	useEffect(() => () => refreshAbortRef.current?.abort(), []);

	const favoriteCount = favoriteCitiesValue === undefined ? 0 : getFavoriteCities().length;

	return {
		favoritesData,
		favoriteCount,
		loading,
		refreshFavoriteCities,
		handleRemoveCity,
		handleReorder,
	};
};
