import { MenuView, type MenuAction } from '@expo/ui/community/menu';
import type { NormalizedData } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { GlassView } from 'expo-glass-effect';
import { Stack } from 'expo-router';
import { goBackOrHome } from '@/navigation';
import { SymbolView } from 'expo-symbols';
import { PlatformColor, Pressable } from 'react-native';
import { useFavoriteToggle } from '@/hooks/useFavoriteToggle';
import { shareWeather } from '../../utils/shareWeather';

interface CityMenuProps {
	weather: NormalizedData;
}

interface CityHeaderButtonsProps {
	weather: NormalizedData | null;
}

const CityMenu = ({ weather }: CityMenuProps) => {
	const { t } = useTranslate('common');
	const { isFavorite, toggle } = useFavoriteToggle(weather);
	const actions: MenuAction[] = [
		{
			id: 'favorite',
			title: t(isFavorite ? 'favorites.remove' : 'favorites.add'),
			image: isFavorite ? 'star.slash' : 'star',
		},
		{ id: 'share', title: t('favorites.share'), image: 'square.and.arrow.up' },
	];

	const onAction = (action: string) => {
		if (action === 'favorite') toggle();
		else void shareWeather(weather.location);
	};

	return (
		<Stack.Toolbar placement="right">
			<Stack.Toolbar.View hidesSharedBackground>
				<MenuView
					style={{ width: 44, height: 44 }}
					actions={actions}
					onPressAction={({ nativeEvent }) => onAction(nativeEvent.event)}
				>
					<GlassView glassEffectStyle="clear" isInteractive style={{ borderRadius: 999, padding: 10 }}>
						<SymbolView name="ellipsis" size={24} weight="semibold" tintColor="white" />
					</GlassView>
				</MenuView>
			</Stack.Toolbar.View>
		</Stack.Toolbar>
	);
};

export const CityHeaderButtons = ({ weather }: CityHeaderButtonsProps) => (
	<>
		<Stack.Toolbar placement="left">
			<Stack.Toolbar.View hidesSharedBackground>
				<Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={goBackOrHome}>
					<GlassView glassEffectStyle="clear" isInteractive style={{ borderRadius: 999, padding: 10 }}>
						<SymbolView
							name="chevron.left"
							size={24}
							weight="semibold"
							tintColor={weather ? 'white' : PlatformColor('label')}
						/>
					</GlassView>
				</Pressable>
			</Stack.Toolbar.View>
		</Stack.Toolbar>
		{weather && <CityMenu weather={weather} />}
	</>
);
