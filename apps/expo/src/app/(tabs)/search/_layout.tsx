import { useTranslate } from '@tolgee/react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { useCssColors } from '@/ui/utils/useCssColors';

export default function SearchLayout() {
	const { t } = useTranslate('common');
	const [background, text] = useCssColors(['--color-screen-background', '--color-label']);
	const backgroundStyle = { backgroundColor: background };
	const nativeProps = { nativeContainerStyle: backgroundStyle };
	const headerShown = Platform.OS !== 'web';

	return (
		<Stack unstable_nativeProps={nativeProps}>
			<Stack.Screen
				name="index"
				options={{
					title: t('search.title'),
					headerTitle: t('search.title'),
					headerTintColor: text,
					headerTransparent: true,
					headerShown,
					contentStyle: backgroundStyle,
				}}
			/>
		</Stack>
	);
}
