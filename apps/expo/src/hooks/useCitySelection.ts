import { fetchWeather } from '@nativeweather/api';
import { extractCity, useCitySearch } from '@/core';
import type { City } from '@nativeweather/types';
import { toast } from '@/ui';
import { useTranslate } from '@tolgee/react';
import { openCity } from '@/navigation';

export const useCitySelection = () => {
	const { t } = useTranslate('common');
	const { query, setQuery, suggestions, recents, addRecent, removeRecent } = useCitySearch();

	const selectCity = (city: City) => {
		addRecent(city);
		setQuery('');
		openCity(city);
	};

	const submit = async () => {
		const text = query.trim();
		if (!text) return;

		const weather = await fetchWeather(text);

		if (!weather) {
			toast.error(t('search.input.error'));

			return;
		}

		addRecent(extractCity(weather));
		setQuery('');
		openCity(weather.location);
	};

	const isSearching = Boolean(query.trim());
	const cities = isSearching ? suggestions : recents;
	const removeCity = isSearching ? undefined : removeRecent;

	return { query, setQuery, cities, selectCity, removeCity, submit };
};
