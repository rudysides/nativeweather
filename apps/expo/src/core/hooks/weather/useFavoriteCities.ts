import {
	addFavoriteCity,
	getFavoriteCities,
	isCityInFavorites,
	removeFavoriteCity,
} from '../../database/crudMMKVService';
import { useFavoriteCitiesValue } from '../../database/useStorage';
import type { City } from '@nativeweather/types';

const handleFavoriteToggle = (city: City) => {
	const isFavorite = isCityInFavorites(city);

	if (isFavorite) removeFavoriteCity(city);
	else addFavoriteCity(city);

	return isFavorite ? 'remove' : 'add';
};

export const useFavoriteCities = () => {
	const favoriteCitiesValue = useFavoriteCitiesValue();

	const favoriteCount = favoriteCitiesValue === undefined ? 0 : getFavoriteCities().length;

	return {
		favoriteCitiesValue,
		favoriteCount,
		handleFavoriteToggle,
	};
};
