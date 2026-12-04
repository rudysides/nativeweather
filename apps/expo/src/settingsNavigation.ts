import type { SettingOptionKey } from '@/ui';
import { router } from 'expo-router';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const openSettingOption = (option: SettingOptionKey) => {
	if (isWeb) router.push({ pathname: '/setting/[option]', params: { option } });
	else router.push({ pathname: '/settings/[option]', params: { option } });
};

export const openAbout = () => router.push(isWeb ? '/setting/about' : '/settings/about');

export const openFeedback = () => router.push(isWeb ? '/setting/feedback' : '/settings/feedback');
