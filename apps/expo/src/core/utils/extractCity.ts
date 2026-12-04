import type { City, NormalizedData } from '@nativeweather/types';

export const getCityRegion = (city: City) => city.region || city.name;

export const extractCity = (weatherData: NormalizedData) => ({
	name: weatherData.location.name,
	region: getCityRegion({
		name: weatherData.location.name,
		region: weatherData.location.region,
		country: weatherData.location.country,
	}),
	country: weatherData.location.country,
});
