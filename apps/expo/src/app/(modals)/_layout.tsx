import { Stack } from 'expo-router';
import { Platform } from 'react-native';

const presentation = Platform.OS === 'web' ? 'transparentModal' : 'card';
const contentStyle = { backgroundColor: 'transparent' };

export default function ModalsLayout() {
	return <Stack screenOptions={{ headerShown: false, contentStyle, presentation }} />;
}
