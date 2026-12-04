import '@/global.css';

import { Stack } from 'expo-router';
import Head from 'expo-router/head';
import { Platform } from 'react-native';
import { AppProviders } from '@/providers/AppProviders';

export const unstable_settings = {
	anchor: '(tabs)',
};

export default function RootLayout() {
	return (
		<AppProviders>
			{Platform.OS === 'web' && (
				<Head>
					<title>NativeWeather</title>
				</Head>
			)}
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(tabs)" />
				<Stack.Screen
					name="(modals)"
					options={{ presentation: Platform.OS === 'web' ? 'transparentModal' : 'modal' }}
				/>
			</Stack>
		</AppProviders>
	);
}
