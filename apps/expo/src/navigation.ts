import { getCityRoute } from '@nativeweather/api';
import type { City } from '@nativeweather/types';
import { router } from 'expo-router';

export const openCity = (location: City) => router.push({ pathname: '/[city]', params: getCityRoute(location) });

export const replaceWithCity = (location: City) =>
	router.replace({ pathname: '/[city]', params: getCityRoute(location) });

export const openMetric = (metric: string, day?: number) => {
	const params = day === undefined ? { metric } : { metric, day: String(day) };

	router.push({ pathname: '/metric/[metric]', params });
};

export const goBackOrHome = () => {
	if (router.canGoBack()) router.back();
	else router.replace('/');
};
