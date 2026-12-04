import { useAppVersion } from '@/core';
import { DesktopShell, DesktopSidebar, HeaderSearch, SettingsList, Text, WebShell } from '@/ui';
import { isTauri } from '@tauri-apps/api/core';
import { useTranslate } from '@tolgee/react';
import { router, Slot } from 'expo-router';
import { openAbout, openFeedback, openSettingOption } from '@/settingsNavigation';

const openHome = () => router.navigate('/');
const openSearch = () => router.navigate('/search');
const openSettings = () => router.navigate('/settings');

export default function TabsLayout() {
	const { t } = useTranslate('settings');
	const version = useAppVersion();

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
		<>
			<Text type="screentitle" className="mb-3">
				{t('settings')}
			</Text>
			<SettingsList
				version={version}
				onOpenOption={openSettingOption}
				onOpenAbout={openAbout}
				onOpenFeedback={openFeedback}
			/>
		</>
	);

	return (
		<WebShell search={<HeaderSearch />} onOpenHome={openHome} drawer={drawer}>
			<Slot />
		</WebShell>
	);
}
