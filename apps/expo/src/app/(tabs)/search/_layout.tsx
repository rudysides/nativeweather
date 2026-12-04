import { useTranslate } from '@tolgee/react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { useCssColors } from '@/ui/utils/useCssColors';

export default function SearchLayout() {
	const { t } = useTranslate('common');
	const [background, text] = useCssColors(['--color-screen-background', '--color-label']);
	const nativeProps = { nativeContainerStyle: { backgroundColor: background } };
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
					contentStyle: { backgroundColor: background },
				}}
			/>
		</Stack>
	);
}
