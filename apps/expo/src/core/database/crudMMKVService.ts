import { storage } from './initStorage';
import { getCityRegion } from '../utils/extractCity';
import type { City } from '@nativeweather/types';

const defaultFavoriteCities: City[] = [
	{ name: 'Praha', region: 'Hlavni mesto Praha', country: 'Czech Republic' },
	{ name: 'New York', region: 'New York', country: 'United States of America' },
	{ name: 'Osaka-Shi', region: 'Osaka', country: 'Japan' },
	{ name: 'London', region: 'City of London, Greater London', country: 'United Kingdom' },
];

const isValidCity = (city: City) =>
	typeof city === 'object' &&
	city !== null &&
	typeof city.name === 'string' &&
	typeof city.region === 'string' &&
	typeof city.country === 'string';

const normalizeCity = (city: City) => {
	const region = city.region === city.country ? '' : city.region;

	return { ...city, region: getCityRegion({ ...city, region }) };
};

const hasSameFields = (first: City, second: City) =>
	first.name === second.name && first.region === second.region && first.country === second.country;

const dedupeCities = (cities: City[]) =>
	cities.filter((city, index) => cities.findIndex((other) => hasSameFields(other, city)) === index);

const saveFavoriteCities = (cities: City[]) => storage.set('favoriteCities', JSON.stringify(cities));

export const isSameCity = (first: City, second: City) => hasSameFields(normalizeCity(first), normalizeCity(second));

export const getFavoriteCities = () => {
	const data = storage.getString('favoriteCities');

	if (data === undefined) {
		saveFavoriteCities(defaultFavoriteCities);

		return [...defaultFavoriteCities];
	}

	try {
		const parsed: unknown = data ? JSON.parse(data) : [];
		if (!Array.isArray(parsed)) return [];

		const cities = dedupeCities(parsed.filter(isValidCity).map(normalizeCity));
		if (JSON.stringify(cities) !== data) saveFavoriteCities(cities);
		return cities;
	} catch (error) {
		console.error('Error reading favorite cities:', error);
		return [];
	}
};

export const isCityInFavorites = (city: City) => getFavoriteCities().some((fav) => isSameCity(fav, city));

export const addFavoriteCity = (city: City) => {
	if (!city.name || !city.region || !city.country) return false;

	const normalized = normalizeCity(city);
	const favorites = getFavoriteCities();
	if (favorites.some((fav) => isSameCity(fav, normalized))) return false;

	saveFavoriteCities([normalized, ...favorites]);
	return true;
};

export const removeFavoriteCity = (city: City) => {
	const favorites = getFavoriteCities();
	const updatedFavorites = favorites.filter((fav) => !isSameCity(fav, city));
	if (favorites.length === updatedFavorites.length) return false;

	saveFavoriteCities(updatedFavorites);
	return true;
};

export const reorderFavoriteCities = (cities: City[]) => {
	const missing = getFavoriteCities().filter((fav) => !cities.some((city) => isSameCity(city, fav)));

	saveFavoriteCities([...cities, ...missing]);
};
