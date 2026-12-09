import { useAlerts } from '@/core';
import { useTranslate } from '@tolgee/react';
import { CardHeader } from '../common/CardHeader';
import { Pressable } from '../common/Pressable';
import { ChevronIcon } from '../icons/ui/ChevronIcon';
import { AlertCircleIcon } from '../icons/ui/AlertCircleIcon';

interface AlertsCardProps {
	onPress: () => void;
}

export const AlertsCard = ({ onPress }: AlertsCardProps) => {
	const { t } = useTranslate('weather');
	const { alerts, mostSevere } = useAlerts();

	if (!mostSevere) return null;

	const icon = <AlertCircleIcon severity={mostSevere.severity} />;
	const header = t('alerts.count', { count: alerts.length });

	return (
		<Pressable
			onPress={onPress}
			className="w-full flex-row items-center justify-between gap-2 rounded-3xl border border-hairline p-4"
		>
			<CardHeader icon={icon} header={header} className="flex-1" />
			<ChevronIcon colorClassName="accent-label" size={24} />
		</Pressable>
	);
};
