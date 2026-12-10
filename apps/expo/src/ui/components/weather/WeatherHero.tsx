import type { NormalizedData } from '@nativeweather/types';
import { clsx } from 'clsx';
import { router } from 'expo-router';
import { Platform, useWindowDimensions, View } from 'react-native';
import { AirQualityCard } from '../airquality/AirQualityCard';
import { AlertsCard } from '../alerts/AlertsCard';
import { FavoriteStar } from '../home/FavoriteStar';
import { halfRowClassName } from '../metrics/MetricCard';
import { MetricCards, MetricCardsSkeleton } from '../metrics/MetricCards';
import { openMetric } from '@/navigation';
import { Skeleton } from '../common/Skeleton';
import { useThreeColumns } from '../layout/useThreeColumns';
import { desktopWidth } from '../../utils/desktopWidth';
import { DailyForecast } from './daily/DailyForecast';
import { HourlyForecast } from './hourly/HourlyForecast';
import { MapsView } from '../maps/MapsView';
import { MainWeather } from './MainWeather';
import { SmartSummary } from './SmartSummary';

const openDay = (day: number) => router.push({ pathname: '/forecast', params: { day: String(day) } });

interface WeatherHeroProps {
	weather: NormalizedData;
}

export const WeatherHero = ({ weather }: WeatherHeroProps) => {
	const threeColumns = useThreeColumns();
	const airQuality = <AirQualityCard onPress={() => router.push('/airquality')} />;
	const isWeb = Platform.OS === 'web';

	return (
		<View className={clsx('gap-4', desktopWidth)}>
			<View className="gap-4 md:flex-row">
				<View className="gap-4 md:flex-1">
					<View>
						<MainWeather
							weather={weather}
							className="-mx-4 -mt-2 rounded-none md:mx-0 md:mt-0 md:rounded-3xl web:mx-0 web:mt-0 web:rounded-3xl"
						/>
						{isWeb && <FavoriteStar weather={weather} className="absolute right-4 bottom-4 z-10 p-1.5" />}
					</View>
					<AlertsCard onPress={() => router.push('/alerts')} />
					<SmartSummary />
					<HourlyForecast />
					{!threeColumns && <View className={halfRowClassName}>{airQuality}</View>}
				</View>
				<View className="gap-4 md:flex-1">
					<DailyForecast onSelectDay={openDay} />
					<MapsView />
				</View>
				{threeColumns && (
					<View className="flex-1 gap-4">
						<MetricCards column lead={airQuality} onOpen={openMetric} />
					</View>
				)}
			</View>
			{!threeColumns && <MetricCards onOpen={openMetric} />}
		</View>
	);
};

export const HeroSkeleton = () => {
	const threeColumns = useThreeColumns();
	const { width } = useWindowDimensions();
	const isIOS = Platform.OS === 'ios';
	const isWeb = Platform.OS === 'web';
	const bleed = isIOS && width < 768;

	return (
		<View className={clsx('gap-4', desktopWidth)} role="status">
			<View className="gap-4 md:flex-row">
				<View className="gap-4 md:flex-1">
					{isWeb ? (
						<Skeleton className="h-72" />
					) : (
						<View className={clsx('-mx-4 -mt-2 md:mx-0 md:mt-0', isIOS ? 'h-58' : 'h-72')}>
							<View className={clsx('absolute inset-x-0 bottom-0', bleed ? '-top-60' : 'top-0')}>
								<Skeleton fill className="rounded-none md:rounded-3xl" />
							</View>
						</View>
					)}
					<Skeleton className="h-48" />
					<Skeleton className="h-52" />
					{!threeColumns && (
						<View className={halfRowClassName}>
							<Skeleton fill className="min-h-44.5" />
						</View>
					)}
				</View>
				<View className="gap-4 md:flex-1">
					<Skeleton className="h-96" />
					<Skeleton fill className="min-h-80" />
				</View>
				{threeColumns && (
					<View className="flex-1 gap-4">
						<MetricCardsSkeleton column />
					</View>
				)}
			</View>
			{!threeColumns && <MetricCardsSkeleton />}
		</View>
	);
};
