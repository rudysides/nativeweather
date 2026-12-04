import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function ModalsLayout() {
	return (
		<Stack
			screenOptions={{
				headerShown: false,
				contentStyle: { backgroundColor: 'transparent' },
				presentation: Platform.OS === 'web' ? 'transparentModal' : 'card',
			}}
		/>
	);
}
