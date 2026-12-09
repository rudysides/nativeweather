import { useStorageBoolean, useStorageString } from '@/core';
import { useTranslate } from '@tolgee/react';
import { Info, MapPinHouse, MessageCircle } from '@/ui/components/icons/lucide';
import { View } from 'react-native';
import { Text } from '../common/Text';
import { ClockFadingIcon } from '../icons/settings/ClockFadingIcon';
import { getSettingOption, optionLabel } from './options';
import type { SettingOptionKey } from './options';
import { RoundView } from '../common/RoundView';
import { SettingsRow, TileIcon } from './SettingsRow';

interface OptionRowProps {
	option: SettingOptionKey;
	onPress: () => void;
	border?: boolean;
}

const OptionRow = ({ option, onPress, border }: OptionRowProps) => {
	const { t } = useTranslate('settings');
	const { storageKey, titleKey, tile, values } = getSettingOption(option);
	const [current] = useStorageString(storageKey);
	const selected = values.find((item) => item.value === current);
	const value = selected && (selected.shortName ?? optionLabel(t, selected));

	return (
		<SettingsRow
			icon={tile.icon}
			tileClassName={tile.className}
			title={t(titleKey)}
			value={value}
			onPress={onPress}
			border={border}
		/>
	);
};

interface SettingsListProps {
	onOpenOption: (option: SettingOptionKey) => void;
	onOpenAbout: () => void;
	onOpenFeedback: () => void;
	version?: string;
	twoColumns?: boolean;
}

export const SettingsList = ({
	onOpenOption,
	onOpenAbout,
	onOpenFeedback,
	version,
	twoColumns = false,
}: SettingsListProps) => {
	const { t } = useTranslate('settings');
	const [showLocalWeather, setShowLocalWeather] = useStorageBoolean('showLocalWeather');
	const [showWorldTime, setShowWorldTime] = useStorageBoolean('showWorldTime');
	const localWeatherToggle = { value: showLocalWeather, onChange: setShowLocalWeather };
	const worldTimeToggle = { value: showWorldTime, onChange: setShowWorldTime };
	const localWeatherIcon = <TileIcon icon={MapPinHouse} />;
	const aboutIcon = <TileIcon icon={Info} />;
	const feedbackIcon = <TileIcon icon={MessageCircle} />;

	const appearance = (
		<RoundView>
			<OptionRow option="theme" onPress={() => onOpenOption('theme')} border />
			<OptionRow option="language" onPress={() => onOpenOption('language')} />
		</RoundView>
	);
	const units = (
		<RoundView>
			<OptionRow option="temperature" onPress={() => onOpenOption('temperature')} border />
			<OptionRow option="units" onPress={() => onOpenOption('units')} border />
			<OptionRow option="aqi" onPress={() => onOpenOption('aqi')} />
		</RoundView>
	);
	const toggles = (
		<RoundView>
			<SettingsRow
				icon={localWeatherIcon}
				tileClassName="bg-system-green"
				title={t('localweather')}
				toggle={localWeatherToggle}
				border
			/>
			<SettingsRow icon={<ClockFadingIcon />} title={t('localtime')} toggle={worldTimeToggle} />
		</RoundView>
	);
	const about = (
		<RoundView>
			<SettingsRow
				icon={aboutIcon}
				tileClassName="bg-system-gray"
				title={t('about.title')}
				onPress={onOpenAbout}
				border
			/>
			<SettingsRow
				icon={feedbackIcon}
				tileClassName="bg-system-red"
				title={t('feedback.title')}
				onPress={onOpenFeedback}
			/>
		</RoundView>
	);
	const footer = (
		<View className="items-center">
			<Text type="caption">NativeWeather</Text>
			{version && (
				<Text type="caption">
					{t('version')}: {version}
				</Text>
			)}
		</View>
	);

	if (twoColumns) {
		return (
			<View className="gap-4">
				<View className="flex-row items-start gap-4">
					<View className="flex-1 gap-4">
						{appearance}
						{units}
					</View>
					<View className="flex-1 gap-4">
						{toggles}
						{about}
					</View>
				</View>
				{footer}
			</View>
		);
	}

	return (
		<View className="gap-4">
			{appearance}
			{units}
			{toggles}
			{about}
			{footer}
		</View>
	);
};
