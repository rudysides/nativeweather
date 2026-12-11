import { MapIcon, ModalScreen } from '@/ui';
import { MapLibreView } from '@/ui/components/maps/MapLibreView.web';
import { useTranslate } from '@tolgee/react';
import { useStackedModal } from '@/hooks/useStackedModal';

export default function MapModal() {
	const { t } = useTranslate('weather');
	const { stacked, onBack, onClose } = useStackedModal();
	const icon = <MapIcon />;

	return (
		<ModalScreen
			size="wide"
			fill
			icon={icon}
			header={t('maps.title')}
			stacked={stacked}
			onBack={onBack}
			onClose={onClose}
		>
			<MapLibreView inModal interactive />
		</ModalScreen>
	);
}
