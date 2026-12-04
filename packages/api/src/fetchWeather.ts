import type { NormalizedData, WeatherAPIResponse } from '@nativeweather/types';
import { baseUrl } from './fetchLocation';
import { mapWeatherApi } from './mapWeatherAPI';

export type WeatherError = 'notfound' | 'offline' | 'error';

export type WeatherResult = { weather: NormalizedData; error?: never } | { weather: null; error?: WeatherError };

const requestForecast = (query: string | number[], signal?: AbortSignal) =>
	fetch(`${baseUrl}/forecast.json?q=${encodeURIComponent(query.toString())}`, { signal }).catch((error) => {
		if (!signal?.aborted) console.error('Failed to fetch weather data:', error);

		return null;
	});

export const fetchWeatherResult = async (
	query: string | number[],
	options?: { signal?: AbortSignal }
): Promise<WeatherResult> => {
	const response = await requestForecast(query, options?.signal);

	if (!response) return options?.signal?.aborted ? { weather: null } : { weather: null, error: 'offline' };

	if (!response.ok) return { weather: null, error: response.status === 404 ? 'notfound' : 'error' };

	try {
		const data: WeatherAPIResponse = await response.json();

		return { weather: mapWeatherApi(data) };
	} catch (error) {
		if (options?.signal?.aborted) return { weather: null };
		console.error('Failed to read weather data:', error);

		return { weather: null, error: 'error' };
	}
};

export const fetchWeather = async (query: string | number[], options?: { signal?: AbortSignal }) => {
	const result = await fetchWeatherResult(query, options);

	return result.weather;
};
