import { useAppVersion } from '@/core';
import { desktopWidth, ScreenWrapper, SettingsList, Text } from '@/ui';
import { isTauri } from '@tauri-apps/api/core';
import { useTranslate } from '@tolgee/react';
import { Platform, View } from 'react-native';
import { openAbout, openFeedback, openSettingOption } from '@/settingsNavigation';

export default function SettingsScreen() {
	const { t } = useTranslate('settings');
	const version = useAppVersion();
	const isWeb = Platform.OS === 'web';

	return (
		<ScreenWrapper>
			<View className={desktopWidth}>
				{isWeb && (
					<Text type="screentitle" className="mb-3">
						{t('settings')}
					</Text>
				)}
				<SettingsList
					version={version}
					twoColumns={isTauri()}
					onOpenOption={openSettingOption}
					onOpenAbout={openAbout}
					onOpenFeedback={openFeedback}
				/>
			</View>
		</ScreenWrapper>
	);
}
