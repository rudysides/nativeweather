import { useTranslate } from '@tolgee/react';
import { router } from 'expo-router';
import { Maximize2 } from '@/ui/components/icons/lucide';
import { Pressable, View } from 'react-native';
import { withUniwind } from 'uniwind';
import { CardHeader } from '../common/CardHeader';
import { RoundView } from '../common/RoundView';
import { MapIcon } from '../icons/main/MapIcon';
import { MapLibreView } from './MapLibreView.web';

const MaximizeIcon = withUniwind(Maximize2);

export const MapsView = () => {
	const { t } = useTranslate('weather');
	const icon = <MapIcon />;

	return (
		<RoundView className="min-h-70 w-full grow gap-3 p-4 max-md:h-112.5">
			<View className="min-w-0 flex-row items-center">
				<CardHeader icon={icon} header={t('maps.title')} className="flex-1" />
				<Pressable
					onPress={() => router.push('/map')}
					accessibilityLabel={t('maps.title')}
					className="shrink-0 cursor-pointer web:hover:opacity-60"
				>
					<MaximizeIcon colorClassName="accent-label" size={20} />
				</Pressable>
			</View>
			<MapLibreView />
		</RoundView>
	);
};
