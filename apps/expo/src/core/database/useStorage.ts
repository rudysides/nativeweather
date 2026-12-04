import { useMMKVBoolean, useMMKVObject, useMMKVString } from 'react-native-mmkv';
import { storage } from './initStorage';
import { booleanStorageDefaults, stringStorageDefaults } from './storageDefaults';

type StorageBooleanKey = 'showLocalWeather' | 'showWorldTime';

export type StorageStringKey = 'currentLang' | 'currentTheme' | 'currentUnits' | 'currentTemp' | 'currentAQI';

export const useStorageBoolean = (key: StorageBooleanKey) => {
	const [value, setValue] = useMMKVBoolean(key, storage);
	const storedValue = value ?? booleanStorageDefaults[key];

	return [storedValue, setValue] as const;
};

export const useStorageString = (key: StorageStringKey) => {
	const [value, setValue] = useMMKVString(key, storage);
	const storedValue = value ?? stringStorageDefaults[key];

	return [storedValue, setValue] as const;
};

export const useFavoriteCitiesValue = () => {
	const [favoriteCities] = useMMKVString('favoriteCities', storage);

	return favoriteCities;
};

export const useStorageObject = <T>(key: string) => useMMKVObject<T>(key, storage);
