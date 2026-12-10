import { useStorageString } from '@/core';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';
import { getSettingOption, optionLabel } from './options';
import type { SettingOptionKey } from './options';
import { RoundView } from '../common/RoundView';
import { Text } from '../common/Text';
import { SettingsRow } from './SettingsRow';

interface OptionListProps {
	option: SettingOptionKey;
}

export const OptionList = ({ option }: OptionListProps) => {
	const { t } = useTranslate('settings');
	const { storageKey, values, valueTileClassName } = getSettingOption(option);
	const [current, setCurrent] = useStorageString(storageKey);
	const sectionKeys = [...new Set(values.map((item) => item.sectionKey))];

	return (
		<View className="gap-6">
			{sectionKeys.map((sectionKey) => {
				const sectionValues = values.filter((item) => item.sectionKey === sectionKey);

				return (
					<View key={sectionKey ?? option} className="gap-3">
						{sectionKey && <Text type="sectiontitle">{t(sectionKey)}</Text>}
						<RoundView>
							{sectionValues.map((item, index) => (
								<SettingsRow
									key={item.value}
									icon={item.icon}
									tileClassName={item.tileClassName ?? valueTileClassName}
									title={optionLabel(t, item) + (item.hint ?? '')}
									selected={current === item.value}
									border={index < sectionValues.length - 1}
									onPress={() => setCurrent(item.value)}
								/>
							))}
						</RoundView>
					</View>
				);
			})}
		</View>
	);
};
