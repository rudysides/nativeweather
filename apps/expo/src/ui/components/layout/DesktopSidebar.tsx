import { extractCity, getFavoriteCities, useLocalWeather } from '@/core';
import { usePathname } from 'expo-router';
import { useEffect } from 'react';
import { create } from 'zustand';
import { FavoriteCities } from '../home/FavoriteCities';
import { LocalWeather } from '../home/LocalWeather';
import { sidebarButton } from './DesktopShell';
import { useHomeLists } from '@/hooks/useHomeLists';
import { openCity, replaceWithCity } from '@/navigation';

const sidebarGrid = 'gap-4';

interface StartupCityState {
	settled: boolean;
}

export const useStartupCitySettled = create<StartupCityState>(() => ({ settled: false }));

export const DesktopSidebar = () => {
	const { showLocalWeather, favorites, error, onRemove } = useHomeLists();

	useOpenFirstCity(showLocalWeather && !error);

	return (
		<>
			{showLocalWeather && <LocalWeather error={error} onOpen={openCity} gridClassName={sidebarGrid} />}
			<FavoriteCities
				favorites={favorites}
				onOpen={openCity}
				onRemove={onRemove}
				gridClassName={sidebarGrid}
				columns={1}
				editButtonClassName={sidebarButton}
			/>
		</>
	);
};

const useOpenFirstCity = (waitForLocalWeather: boolean) => {
	const pathname = usePathname();
	const localWeather = useLocalWeather((state) => state.weatherData);
	const settled = useStartupCitySettled((state) => state.settled);

	useEffect(() => {
		if (settled) return;

		const settle = () => useStartupCitySettled.setState({ settled: true });

		if (pathname !== '/') {
			settle();

			return;
		}

		if (waitForLocalWeather && !localWeather) return;

		const city = waitForLocalWeather && localWeather ? extractCity(localWeather) : getFavoriteCities()[0];
		if (city) replaceWithCity(city);
		settle();
	}, [settled, pathname, waitForLocalWeather, localWeather]);
};
