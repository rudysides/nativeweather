import { DesktopShell, DesktopSidebar, HeaderSearch, SettingsList, Text, WebShell } from '@/ui';
import { isTauri } from '@tauri-apps/api/core';
import { useTranslate } from '@tolgee/react';
import { router, Slot } from 'expo-router';
import { View } from 'react-native';
import { openAbout, openFeedback, openSettingOption } from '@/settingsNavigation';

const openHome = () => router.navigate('/');
const openSearch = () => router.navigate('/search');
const openSettings = () => router.navigate('/settings');

export default function TabsLayout() {
	const { t } = useTranslate('settings');

	if (isTauri()) {
		return (
			<DesktopShell
				sidebar={<DesktopSidebar />}
				onOpenHome={openHome}
				onOpenSearch={openSearch}
				onOpenSettings={openSettings}
			>
				<Slot />
			</DesktopShell>
		);
	}

	const drawer = (
		<View className="gap-4">
			<Text type="screentitle">{t('settings')}</Text>
			<SettingsList onOpenOption={openSettingOption} onOpenAbout={openAbout} onOpenFeedback={openFeedback} />
		</View>
	);

	return (
		<WebShell search={<HeaderSearch />} onOpenHome={openHome} drawer={drawer}>
			<Slot />
		</WebShell>
	);
}
