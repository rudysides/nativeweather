import { useTranslate } from '@tolgee/react';
import { NativeTabs } from 'expo-router/native-tabs';
import { useCssColors } from '@/ui/utils/useCssColors';

export default function TabsLayout() {
	const { t } = useTranslate('common');
	const [label, primary] = useCssColors(['--color-label', '--color-primary-blue']);
	const labelStyle = { selected: { color: label } };

	return (
		<NativeTabs labelStyle={labelStyle}>
			<NativeTabs.Trigger name="(home)">
				<NativeTabs.Trigger.Label>{t('tab.home')}</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" selectedColor={primary} />
			</NativeTabs.Trigger>
			<NativeTabs.Trigger name="search">
				<NativeTabs.Trigger.Label>{t('tab.search')}</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" selectedColor={primary} />
			</NativeTabs.Trigger>
			<NativeTabs.Trigger name="settings">
				<NativeTabs.Trigger.Label>{t('tab.settings')}</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon
					sf={{ default: 'gearshape', selected: 'gearshape.fill' }}
					md="settings"
					selectedColor={primary}
				/>
			</NativeTabs.Trigger>
		</NativeTabs>
	);
}
