import type { SettingOptionKey } from '@/ui';
import { router } from 'expo-router';
import { Platform } from 'react-native';

export const openSettingOption = (option: SettingOptionKey) =>
	Platform.OS === 'web'
		? router.push({ pathname: '/setting/[option]', params: { option } })
		: router.push({ pathname: '/settings/[option]', params: { option } });

export const openAbout = () => router.push(Platform.OS === 'web' ? '/setting/about' : '/settings/about');

export const openFeedback = () => router.push(Platform.OS === 'web' ? '/setting/feedback' : '/settings/feedback');
