import { fetchWeather } from '@nativeweather/api';
import { useCitySearch } from '@/core';
import type { City } from '@nativeweather/types';
import { toast } from '@/ui';
import { useTranslate } from '@tolgee/react';
import { openCity } from '@/navigation';

export const useCitySelection = () => {
	const { t } = useTranslate('common');
	const { query, setQuery, suggestions, recents, addRecent } = useCitySearch();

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

		setQuery('');
		openCity(weather.location);
	};

	const cities = query.trim() ? suggestions : recents;

	return { query, setQuery, cities, selectCity, submit };
};
