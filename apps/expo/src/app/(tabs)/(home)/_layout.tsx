import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function HomeLayout() {
	return (
		<Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
			<Stack.Screen name="index" options={{ headerShown: false }} />
			<Stack.Screen
				name="[city]"
				options={{ headerTintColor: 'white', headerShown: Platform.OS !== 'web' }}
				dangerouslySingular={() => 'city'}
			/>
		</Stack>
	);
}
