import { isTauri } from '@tauri-apps/api/core';
import { openUrl } from '@tauri-apps/plugin-opener';
import { Linking } from 'react-native';

export const openExternal = (url: string) => {
	if (isTauri()) void openUrl(url);
	else void Linking.openURL(url);
};
