import { getCityRoute } from '@nativeweather/api';
import type { City } from '@nativeweather/types';
import { router } from 'expo-router';

export const openCity = (location: City) => router.push({ pathname: '/[city]', params: getCityRoute(location) });

export const replaceWithCity = (location: City) =>
	router.replace({ pathname: '/[city]', params: getCityRoute(location) });
