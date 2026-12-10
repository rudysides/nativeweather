import { getLandscapeKey, useCityWeather, useWeather } from '@/core';
import { getCityRoute, getCityTitle, isReservedSlug } from '@nativeweather/api';
import type { NormalizedData } from '@nativeweather/types';
import {
	Button,
	CityHeaderButtons,
	FavoriteStar,
	getLandscapeColor,
	HeroSkeleton,
	ScreenWrapper,
	ShareButton,
	shareWeather,
	StatusView,
	SuggestedCities,
	toast,
	WeatherHero,
} from '@/ui';
import { useTranslate } from '@tolgee/react';
import { isTauri } from '@tauri-apps/api/core';
import { router, Stack, Unmatched, useFocusEffect, useIsFocused, useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';
import { useCallback, useState } from 'react';
import { Platform, RefreshControl, StatusBar, View } from 'react-native';
import { openCity } from '@/navigation';

interface AndroidHeaderActionsProps {
	weather: NormalizedData;
}

const AndroidHeaderActions = ({ weather }: AndroidHeaderActionsProps) => {
	const { t } = useTranslate('common');
	const share = () => void shareWeather(weather.location);

	return (
		<View className="flex-row items-center gap-4">
			<ShareButton label={t('favorites.share')} color="white" onPress={share} />
			<FavoriteStar weather={weather} color="white" />
		</View>
	);
};

type CityParams = {
	city: string;
	r?: string;
	cr?: string;
};

const isShownAt = (weather: NormalizedData | null, { city, r, cr }: CityParams) => {
	if (!weather) return false;

	const route = getCityRoute(weather.location);

	return route.city === city && route.r === r && route.cr === cr;
};

const isSameLocation = (first: NormalizedData | null, second: NormalizedData | null) =>
	first?.location.lat === second?.location.lat && first?.location.lon === second?.location.lon;

interface CityContentProps {
	weather: NormalizedData | null;
	error: string | null;
	loaded: boolean;
	onRetry: () => void;
}

const CityContent = ({ weather, error, loaded, onRetry }: CityContentProps) => {
	const { t } = useTranslate('common');

	if (error === 'notfound') {
		return (
			<StatusView icon="notfound" title={t('status.notfound.title')} message={t('status.notfound.message')}>
				<SuggestedCities onOpen={openCity} />
			</StatusView>
		);
	}

	if (error) {
		return (
			<StatusView icon="error" title={t(`status.${error}.title`)} message={t(`status.${error}.message`)}>
				<Button onPress={onRetry}>{t('status.retry')}</Button>
			</StatusView>
		);
	}

	if (weather && loaded) return <WeatherHero weather={weather} />;

	return <HeroSkeleton />;
};

const CityWeather = (params: CityParams) => {
	const { t } = useTranslate('common');
	const requested = [params.city, params.r, params.cr].filter(Boolean).join(', ');
	const [query, setQuery] = useState(requested);
	const { weather, error, refresh, retry } = useCityWeather(query);
	const setWeatherData = useWeather((state) => state.setWeatherData);
	const storeWeather = useWeather((state) => state.weatherData);
	const shownAtUrl = isShownAt(weather, params);
	const focused = useIsFocused();

	if (requested !== query && !shownAtUrl) setQuery(requested);

	useFocusEffect(
		useCallback(() => {
			if (weather) void setWeatherData(weather);
		}, [weather, setWeatherData])
	);

	useFocusEffect(
		useCallback(() => {
			if (weather && !shownAtUrl) router.setParams(getCityRoute(weather.location));
		}, [weather, shownAtUrl])
	);

	const [refreshing, setRefreshing] = useState(false);
	const sky = weather && getLandscapeColor(getLandscapeKey(weather.current.condition.code), weather.current.isDay);
	const screenOptions = {
		title: weather?.location.name ?? '',
		headerBackVisible: Platform.OS !== 'ios',
		headerTransparent: Platform.OS === 'ios' && (Boolean(sky) || !error),
		headerShadowVisible: !sky,
		headerTitleStyle: sky ? { color: 'white' } : undefined,
		headerStyle: sky ? { backgroundColor: sky } : undefined,
		headerRight: sky && Platform.OS === 'android' ? () => <AndroidHeaderActions weather={weather} /> : undefined,
	};
	const showHead = Platform.OS === 'web' && focused && weather;
	const showHeaderButtons = Platform.OS === 'ios';
	const centered = isTauri() && Boolean(error);

	const onRefresh = async () => {
		setRefreshing(true);

		const refreshed = await refresh();

		setRefreshing(false);

		if (refreshed) toast.success(t('toast.refreshed'));
		else toast.error(t('toast.notrefreshed'));
	};

	const refreshControl = weather ? (
		<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="white" />
	) : undefined;

	return (
		<View className="flex-1 bg-screen-background">
			<Stack.Screen options={screenOptions} />
			{focused && Platform.OS === 'ios' && <StatusBar barStyle="light-content" />}
			{showHead && (
				<Head>
					<title>{getCityTitle(weather.location)}</title>
				</Head>
			)}
			{showHeaderButtons && <CityHeaderButtons weather={weather} />}
			<ScreenWrapper centered={centered} overscrollColor={sky ?? undefined} refreshControl={refreshControl}>
				<CityContent weather={weather} error={error} loaded={isSameLocation(storeWeather, weather)} onRetry={retry} />
			</ScreenWrapper>
		</View>
	);
};

export default function CityScreen() {
	const { city, r, cr } = useLocalSearchParams<CityParams>();

	if (isReservedSlug(city)) return <Unmatched />;

	return <CityWeather city={city} r={r} cr={cr} />;
}
