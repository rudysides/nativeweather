import { desktopWidth, ScreenWrapper, SettingsList, Text } from '@/ui';
import { isTauri } from '@tauri-apps/api/core';
import { useTranslate } from '@tolgee/react';
import { Platform, View } from 'react-native';
import { clsx } from 'clsx';
import { openAbout, openFeedback, openSettingOption } from '@/settingsNavigation';

export default function SettingsScreen() {
	const { t } = useTranslate('settings');
	const isWeb = Platform.OS === 'web';

	return (
		<ScreenWrapper>
			<View className={clsx('gap-4', desktopWidth)}>
				{isWeb && <Text type="screentitle">{t('settings')}</Text>}
				<SettingsList
					twoColumns={isTauri()}
					onOpenOption={openSettingOption}
					onOpenAbout={openAbout}
					onOpenFeedback={openFeedback}
				/>
			</View>
		</ScreenWrapper>
	);
}
