import type { NormalizedData } from '@nativeweather/types';
import { countryCode } from './countryCode';

export const getCityTitle = ({ name, country }: Pick<NormalizedData['location'], 'name' | 'country'>) => {
	const code = countryCode(country);
	const countryLabel = code.length === 2 ? code.toUpperCase() : country;

	return `${name} (${countryLabel}) | NativeWeather`;
};
