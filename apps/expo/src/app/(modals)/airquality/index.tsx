import { useWeather } from '@/core';
import { AirQualityGrid, AirQualityIcon, ModalScreen } from '@/ui';
import { useTranslate } from '@tolgee/react';
import { Redirect, router } from 'expo-router';
import type { Pollutant } from '@/core';
import { useStackedModal } from '@/hooks/useStackedModal';

const openPollutant = (pollutant: Pollutant) =>
	router.push({ pathname: '/airquality/[pollutant]', params: { pollutant } });

export default function AirQualityModal() {
	const { t } = useTranslate('weather');
	const hasData = useWeather((state) => Boolean(state.airQualityData));
	const { onClose } = useStackedModal();

	if (!hasData) return <Redirect href="/" />;

	const icon = <AirQualityIcon />;

	return (
		<ModalScreen size="medium" header={t('airquality.title')} icon={icon} onClose={onClose}>
			<AirQualityGrid onOpen={openPollutant} />
		</ModalScreen>
	);
}
