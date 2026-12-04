import { getAlertKey, useAlerts } from '@/core';
import { AlertList, ModalScreen, SeverityDot } from '@/ui';
import { useTranslate } from '@tolgee/react';
import { Redirect, router } from 'expo-router';
import type { WeatherAlert } from '@nativeweather/types';
import { useStackedModal } from '@/hooks/useStackedModal';

const openAlert = (alert: WeatherAlert) =>
	router.push({ pathname: '/alerts/[alert]', params: { alert: getAlertKey(alert) } });

export default function AlertsModal() {
	const { t } = useTranslate('weather');
	const { alerts, mostSevere } = useAlerts();
	const { onClose } = useStackedModal();

	if (!alerts.length) return <Redirect href="/" />;

	const icon = <SeverityDot severity={mostSevere?.severity} />;

	return (
		<ModalScreen header={t('alerts.modaltitle')} icon={icon} onClose={onClose}>
			<AlertList alerts={alerts} onOpen={openAlert} />
		</ModalScreen>
	);
}
