import { isTauri } from '@tauri-apps/api/core';
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

const wide = Platform.OS === 'web' && !isTauri() ? window.matchMedia('(width >= 104rem)') : undefined;

const subscribe = (onChange: () => void) => {
	wide?.addEventListener('change', onChange);
	return () => wide?.removeEventListener('change', onChange);
};

export const useThreeColumns = () => useSyncExternalStore(subscribe, () => wide?.matches ?? false);
