import { Stack } from 'expo-router';
import { Platform } from 'react-native';

const cityOptions = { headerTintColor: 'white', headerShown: Platform.OS !== 'web' };

export default function HomeLayout() {
	return (
		<Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
			<Stack.Screen name="index" options={{ headerShown: false }} />
			<Stack.Screen name="[city]" options={cityOptions} dangerouslySingular={() => 'city'} />
		</Stack>
	);
}
