import { useWeather } from '@/core';
import { isMetricId, metricDefinitions, ModalScreen } from '@/ui';
import { useTranslate } from '@tolgee/react';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useStackedModal } from '@/hooks/useStackedModal';

const selectDay = (index: number) => router.setParams({ day: String(index) });

export default function MetricModal() {
	const { metric, day } = useLocalSearchParams<{ metric: string; day?: string }>();
	const { t } = useTranslate('weather');
	const { stacked, onBack, onClose } = useStackedModal();
	const days = useWeather((state) => state.weatherData?.forecast.forecastday);

	if (!days?.length || !isMetricId(metric)) return <Redirect href="/" />;

	const { Icon, titleKey, Modal } = metricDefinitions[metric];
	const dayIndex = Math.min(Math.max(0, Number(day) || 0), days.length - 1);
	const icon = <Icon />;

	return (
		<ModalScreen header={t(titleKey)} icon={icon} stacked={stacked} onBack={onBack} onClose={onClose}>
			<Modal dayIndex={dayIndex} onSelectDay={selectDay} />
		</ModalScreen>
	);
}
