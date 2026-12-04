import { formatDayTitle, useWeather } from '@/core';
import { DayForecast, DaysToggle, ModalScreen } from '@/ui';
import { useTolgee } from '@tolgee/react';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { goBackOrHome, openMetric } from '@/navigation';

const selectDay = (index: number) => router.setParams({ day: String(index) });

export default function ForecastModal() {
	const { day } = useLocalSearchParams<{ day?: string }>();
	const language = useTolgee(['language']).getLanguage() ?? 'en-US';
	const days = useWeather((state) => state.weatherData?.forecast.forecastday);

	if (!days?.length) return <Redirect href="/" />;

	const dayIndex = Math.min(Math.max(0, Number(day) || 0), days.length - 1);
	const { date } = days[dayIndex];
	const header = formatDayTitle(date, language);
	const toolbar = <DaysToggle selectedIndex={dayIndex} onSelect={selectDay} />;

	return (
		<ModalScreen header={header} onClose={goBackOrHome} tall toolbar={toolbar}>
			<DayForecast dayIndex={dayIndex} onOpenMetric={openMetric} />
		</ModalScreen>
	);
}
