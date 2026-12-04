import type { City } from '@nativeweather/types';

export const baseUrl = 'https://api.nativeweather.app';

export const fetchLocation = async (searchedLocation: string | number[], options?: { signal?: AbortSignal }) => {
	const locationUrl = `${baseUrl}/search.json?q=${encodeURIComponent(searchedLocation.toString())}`;

	try {
		const response = await fetch(locationUrl, { signal: options?.signal });

		if (!response.ok) {
			throw new Error(`Location request failed (${response.status})`);
		}

		const locationData: City[] | null = await response.json();

		if (!locationData) {
			throw new Error("Can't fetch suggestions");
		}

		return locationData;
	} catch (error) {
		if (options?.signal?.aborted) return null;
		console.error('Failed to fetch suggestions data:', error);

		return null;
	}
};
