import { getVersion } from '@tauri-apps/api/app';
import { isTauri } from '@tauri-apps/api/core';
import Constants from 'expo-constants';
import { useEffect, useState } from 'react';

export const useAppVersion = () => {
	const [version, setVersion] = useState(Constants.expoConfig?.version);

	useEffect(() => {
		if (isTauri()) void getVersion().then(setVersion);
	}, []);

	return version;
};
