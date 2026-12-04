import { extractCity, isCityInFavorites, useFavoriteCities } from '@/core';
import type { NormalizedData } from '@nativeweather/types';
import { favoriteToast } from '@/ui';
import { useTranslate } from '@tolgee/react';

export const useFavoriteToggle = (weather: NormalizedData) => {
	const { t } = useTranslate('common');
	const { favoriteCitiesValue, handleFavoriteToggle } = useFavoriteCities();
	const city = extractCity(weather);
	const isFavorite = favoriteCitiesValue !== undefined && isCityInFavorites(city);

	const label = (favorite: boolean) => t(favorite ? 'favorites.delete' : 'favorites.title');

	const toggle = () => {
		const type = handleFavoriteToggle(city);

		favoriteToast(type, t(`toast.${type}`, { name: city.name }));
	};

	return { isFavorite, label, toggle };
};
