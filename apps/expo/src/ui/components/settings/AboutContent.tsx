import { useAppVersion } from '@/core';
import { useTranslate } from '@tolgee/react';
import { FileText, ShieldCheck, Tag } from '@/ui/components/icons/lucide';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Linking, Pressable as NativePressable, View } from 'react-native';
import { Pressable } from '../common/Pressable';
import { RoundView } from '../common/RoundView';
import { Separator } from '../common/Separator';
import { Text } from '../common/Text';
import { ChevronIcon } from '../icons/ui/ChevronIcon';
import { OpenFreeMapLogo } from '../icons/logos/OpenFreeMapLogo';
import { OpenMeteoLogo } from '../icons/logos/OpenMeteoLogo';
import { WeatherAPILogo } from '../icons/logos/WeatherAPILogo';
import { SettingsRow, TileIcon } from './SettingsRow';

interface DataSource {
	name: string;
	logo: ReactNode;
	url: string;
}

const dataSources: DataSource[] = [
	{
		name: 'Weather API',
		logo: <WeatherAPILogo />,
		url: 'https://www.weatherapi.com/',
	},
	{
		name: 'OpenMeteo API',
		logo: <OpenMeteoLogo colorClassName="accent-label" />,
		url: 'https://open-meteo.com/',
	},
	{
		name: 'OpenFreeMap',
		logo: <OpenFreeMapLogo />,
		url: 'https://openfreemap.org/',
	},
];

interface DataSourceRowProps {
	source: DataSource;
	onOpen: (url: string) => void;
}

const DataSourceRow = ({ source, onOpen }: DataSourceRowProps) => {
	const { name, logo, url } = source;

	return (
		<Pressable onPress={() => onOpen(url)} accessibilityRole="link" className="flex-row items-center gap-3 px-4 py-3.5">
			<View className="size-9 items-center justify-center rounded-xl bg-tertiary-system-background">{logo}</View>
			<Text type="body" className="min-w-0 flex-1 font-semibold">
				{name}
			</Text>
			<ChevronIcon colorClassName="accent-label" size={26} />
		</Pressable>
	);
};

interface AboutContentProps {
	openUrl?: (url: string) => void;
}

export const AboutContent = ({ openUrl = (url) => void Linking.openURL(url) }: AboutContentProps) => {
	const { t } = useTranslate('settings');
	const [year] = useState(() => new Date().getFullYear());
	const privacyIcon = <TileIcon icon={ShieldCheck} />;
	const termsIcon = <TileIcon icon={FileText} />;
	const versionIcon = <TileIcon icon={Tag} />;
	const version = useAppVersion();

	return (
		<View className="gap-4">
			<RoundView>
				<SettingsRow icon={versionIcon} tileClassName="bg-system-gray" title={t('version')} value={version} />
			</RoundView>
			<View className="gap-2">
				<Text type="sectiontitle">{t('about.description')}</Text>
				<RoundView className="px-4 py-3.5">
					<Text type="body">{t('about.aboutapp')}</Text>
				</RoundView>
			</View>
			<View className="gap-2">
				<Text type="sectiontitle">{t('datasource.title')}</Text>
				<RoundView>
					{dataSources.map((source, index) => (
						<View key={source.name}>
							{index > 0 && <Separator className="mx-4" />}
							<DataSourceRow source={source} onOpen={openUrl} />
						</View>
					))}
				</RoundView>
			</View>
			<View className="gap-2">
				<Text type="sectiontitle">{t('legal.title')}</Text>
				<RoundView>
					<SettingsRow
						icon={privacyIcon}
						tileClassName="bg-system-gray"
						title={t('privacyPolicy')}
						onPress={() => openUrl('https://nativeweather.pages.dev/policy')}
						border
					/>
					<SettingsRow
						icon={termsIcon}
						tileClassName="bg-system-gray"
						title={t('termsOfService')}
						onPress={() => openUrl('https://nativeweather.pages.dev/tos')}
					/>
				</RoundView>
			</View>
			<View className="flex-row items-center justify-center gap-1">
				<Text type="caption">© {year}</Text>
				<NativePressable onPress={() => openUrl('https://bitwebs.pages.dev')} accessibilityRole="link">
					<Text type="caption" className="web:hover:underline">
						BitWebs
					</Text>
				</NativePressable>
			</View>
		</View>
	);
};
