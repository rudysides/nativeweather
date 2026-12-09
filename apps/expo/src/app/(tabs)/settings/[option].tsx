import { getSettingOption, isSettingOptionKey, OptionList, ScreenWrapper } from '@/ui';
import { useTranslate } from '@tolgee/react';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';

export default function SettingOptionScreen() {
	const { option } = useLocalSearchParams<{ option: string }>();
	const { t } = useTranslate('settings');

	if (!isSettingOptionKey(option)) return <Redirect href="/settings" />;

	const { titleKey } = getSettingOption(option);
	const title = t(titleKey);

	return (
		<>
			<Stack.Screen options={{ title }} />
			<ScreenWrapper>
				<OptionList option={option} />
			</ScreenWrapper>
		</>
	);
}
