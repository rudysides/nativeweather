import { Accuracy, getCurrentPositionAsync, requestForegroundPermissionsAsync } from 'expo-location';
import { LocalWeatherError } from './locationError';

const rejectAfter = (milliseconds: number, error: Error, settled: Promise<unknown>) =>
	new Promise<never>((_, reject) => {
		const timeout = setTimeout(() => reject(error), milliseconds);

		void settled.catch(() => null).then(() => clearTimeout(timeout));
	});

export const getCoordinates = async () => {
	const { status } = await requestForegroundPermissionsAsync();
	if (status !== 'granted') throw new LocalWeatherError('permission', 'Location permission was denied.');

	const position = getCurrentPositionAsync({ accuracy: Accuracy.Balanced });
	const timeoutError = new LocalWeatherError('timeout', 'Location request timed out.');
	const { coords } = await Promise.race([position, rejectAfter(15_000, timeoutError, position)]);

	return [coords.latitude, coords.longitude];
};
