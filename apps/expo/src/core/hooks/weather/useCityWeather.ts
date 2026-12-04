import { fetchWeatherResult } from '@nativeweather/api';
import type { WeatherResult } from '@nativeweather/api';
import { useCallback, useEffect, useState } from 'react';

interface LoadedResult {
	result: WeatherResult;
	query: string;
	attempt: number;
}

export const useCityWeather = (query: string) => {
	const [attempt, setAttempt] = useState(0);
	const [loadedResult, setLoadedResult] = useState<LoadedResult | null>(null);

	useEffect(() => {
		const controller = new AbortController();
		void fetchWeatherResult(query, { signal: controller.signal }).then((loaded) => {
			if (!controller.signal.aborted) setLoadedResult({ result: loaded, query, attempt });
		});
		return () => controller.abort();
	}, [query, attempt]);

	const refresh = useCallback(async () => {
		const loaded = await fetchWeatherResult(query);
		if (loaded.weather) setLoadedResult({ result: loaded, query, attempt });
		return Boolean(loaded.weather);
	}, [query, attempt]);

	const retry = useCallback(() => setAttempt((value) => value + 1), []);

	const isSettled = loadedResult?.query === query && loadedResult.attempt === attempt;
	const settled = isSettled ? loadedResult.result : null;

	return { weather: settled?.weather ?? null, error: settled?.error ?? null, refresh, retry };
};
