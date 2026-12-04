import { fetchAirQuality } from '@nativeweather/api';
import type { NormalizedData, OpenMeteoAQI } from '@nativeweather/types';

interface WeatherData {
	weatherData: NormalizedData | null;
	airQualityData: OpenMeteoAQI | null;
}

const isSameLocation = (current: NormalizedData | null, next: NormalizedData) =>
	current?.location.lat === next.location.lat && current?.location.lon === next.location.lon;

export const createWeatherDataUpdater = (get: () => WeatherData, set: (state: Partial<WeatherData>) => void) => {
	const latest = { requestId: 0 };

	return async (data: NormalizedData | null) => {
		latest.requestId += 1;

		const request = latest.requestId;

		if (!data) {
			set({ weatherData: null, airQualityData: null });
			return;
		}

		set(isSameLocation(get().weatherData, data) ? { weatherData: data } : { weatherData: data, airQualityData: null });

		const airQuality = await fetchAirQuality(data.location.lat, data.location.lon);
		if (airQuality && request === latest.requestId && isSameLocation(get().weatherData, data)) {
			set({ airQualityData: airQuality });
		}
	};
};
