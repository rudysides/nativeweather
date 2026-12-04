import { Stack } from 'expo-router';
import { Platform } from 'react-native';

const presentation = Platform.OS === 'web' ? 'transparentModal' : 'card';

export default function ModalsLayout() {
	return (
		<Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' }, presentation }} />
	);
}
