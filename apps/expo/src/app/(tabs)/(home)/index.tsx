import {
	FavoriteCities,
	HeroSkeleton,
	LocalWeather,
	NativeWeatherLogo,
	ScreenWrapper,
	StatusView,
	toast,
	useStartupCitySettled,
} from '@/ui';
import { isTauri } from '@tauri-apps/api/core';
import { useTranslate } from '@tolgee/react';
import { useState } from 'react';
import { Platform, RefreshControl, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHomeLists } from '@/hooks/useHomeLists';
import { openCity } from '@/navigation';

export default function Home() {
	return isTauri() ? <DesktopHome /> : <HomeScreen />;
}

const DesktopHome = () => {
	const { t } = useTranslate('common');
	const settled = useStartupCitySettled((state) => state.settled);

	return (
		<View className="flex-1 bg-screen-background">
			<ScreenWrapper centered={settled}>
				{settled ? (
					<StatusView icon="notfound" title={t('status.empty.title')} message={t('status.empty.message')} />
				) : (
					<HeroSkeleton />
				)}
			</ScreenWrapper>
		</View>
	);
};

const HomeScreen = () => {
	const { t } = useTranslate('common');
	const { top } = useSafeAreaInsets();
	const { showLocalWeather, favorites, error, onRemove } = useHomeLists();
	const [refreshing, setRefreshing] = useState(false);
	const contentStyle = Platform.OS === 'ios' ? undefined : { paddingTop: top };
	const showLogo = Platform.OS !== 'web';

	const onRefresh = async () => {
		setRefreshing(true);

		const result = await favorites.refreshFavoriteCities({ showLoading: false });

		setRefreshing(false);

		if (!result) return;
		if (result.hasError) toast.error(t('toast.notrefreshed'));
		else toast.success(t('toast.refreshed'));
	};

	const refreshControl = <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />;

	return (
		<View className="flex-1 bg-screen-background">
			<ScreenWrapper refreshControl={refreshControl}>
				<View className="gap-4" style={contentStyle}>
					{showLogo && (
						<View className="pt-2">
							<NativeWeatherLogo colorClassName="accent-label" />
						</View>
					)}
					{showLocalWeather && <LocalWeather error={error} onOpen={openCity} />}
					<FavoriteCities favorites={favorites} onOpen={openCity} onRemove={onRemove} />
				</View>
			</ScreenWrapper>
		</View>
	);
};
