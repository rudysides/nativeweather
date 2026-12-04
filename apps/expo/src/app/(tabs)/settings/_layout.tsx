import { useTranslate } from '@tolgee/react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { useCssColors } from '@/ui/utils/useCssColors';

export default function SettingsLayout() {
	const { t } = useTranslate('settings');
	const [background, text] = useCssColors(['--color-screen-background', '--color-label']);
	const backgroundStyle = { backgroundColor: background };
	const nativeProps = { nativeContainerStyle: backgroundStyle };
	const headerShown = Platform.OS !== 'web';

	return (
		<Stack
			unstable_nativeProps={nativeProps}
			screenOptions={{
				headerShown,
				headerTransparent: true,
				headerTintColor: text,
				headerBackButtonDisplayMode: 'minimal',
				contentStyle: backgroundStyle,
			}}
		>
			<Stack.Screen
				name="index"
				options={{
					headerLargeTitleEnabled: true,
					headerTitle: t('settings'),
					headerStyle: { backgroundColor: 'transparent' },
				}}
			/>
			<Stack.Screen name="about" options={{ headerTitle: t('about.title') }} />
			<Stack.Screen name="feedback" options={{ title: t('feedback.title') }} />
		</Stack>
	);
}
