import { buildSlug } from '@nativeweather/api';
import type { NormalizedData } from '@nativeweather/types';
import { Platform, Share } from 'react-native';

export const shareWeather = async (location: NormalizedData['location']) => {
	const url = new URL(buildSlug(location), 'https://nativeweather.app').href;

	try {
		await Share.share(Platform.OS === 'ios' ? { url } : { message: url });
	} catch (error) {
		console.error('Error sharing:', error);
	}
};
