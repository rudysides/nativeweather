import { availableLanguages } from '@/core';
import type { StorageStringKey } from '@/core';
import { Languages, Moon, Paintbrush, Ruler, Sun, Thermometer } from '@/ui/components/icons/lucide';
import type { ReactNode } from 'react';
import { AirQualitySettingsIcon } from '../icons/settings/AirQualitySettingsIcon';
import { CelsiusIcon } from '../icons/settings/CelsiusIcon';
import { ChineseFlag } from '../icons/settings/ChineseFlag';
import { CzechFlag } from '../icons/settings/CzechFlag';
import { EnglishFlag } from '../icons/settings/EnglishFlag';
import { EUFLag } from '../icons/settings/EUFlag';
import { FahrenheitIcon } from '../icons/settings/FahrenheitIcon';
import { FrenchFlag } from '../icons/settings/FrenchFlag';
import { GermanFlag } from '../icons/settings/GermanFlag';
import { InchesIcon } from '../icons/settings/InchesIcon';
import { ItalianFlag } from '../icons/settings/ItalianFlag';
import { MillimetresIcon } from '../icons/settings/MillimetresIcon';
import { NitrogenDioxideIcon, OzoneIcon, Pm10Icon, Pm25Icon } from '../icons/settings/PollutantIcons';
import { PolishFlag } from '../icons/settings/PolishFlag';
import { USAFlag } from '../icons/settings/USAFlag';
import { TileIcon } from './SettingsRow';

interface SettingValue {
	value: string;
	icon: ReactNode;
	labelKey?: string;
	name?: string;
	hint?: string;
	tileClassName?: string;
	shortName?: string;
	sectionKey?: string;
}

interface SettingTile {
	icon: ReactNode;
	className: string;
}

interface SettingOption {
	storageKey: StorageStringKey;
	titleKey: string;
	tile: SettingTile;
	valueTileClassName: string;
	values: SettingValue[];
}

const blue = 'bg-primary-blue';
const flagTile = 'bg-tertiary-system-background';

interface LanguageOption {
	name: string;
	flag: ReactNode;
}

const languages: Record<string, LanguageOption> = {
	'en-US': { name: 'English', flag: <EnglishFlag /> },
	'cs-CZ': { name: 'Čeština', flag: <CzechFlag /> },
	'de-DE': { name: 'Deutsch', flag: <GermanFlag /> },
	'pl-PL': { name: 'Polski', flag: <PolishFlag /> },
	'fr-FR': { name: 'Français', flag: <FrenchFlag /> },
	'it-IT': { name: 'Italiano', flag: <ItalianFlag /> },
	'zh-CN': { name: '简体中文', flag: <ChineseFlag /> },
};

export type SettingOptionKey = 'theme' | 'language' | 'temperature' | 'units' | 'aqi';

const settingOptions: Record<SettingOptionKey, SettingOption> = {
	theme: {
		storageKey: 'currentTheme',
		titleKey: 'theme.title',
		tile: { icon: <TileIcon icon={Paintbrush} />, className: blue },
		valueTileClassName: blue,
		values: [
			{ value: 'light', labelKey: 'theme.light', icon: <TileIcon icon={Sun} /> },
			{ value: 'dark', labelKey: 'theme.dark', icon: <TileIcon icon={Moon} /> },
			{ value: 'system', labelKey: 'theme.system', icon: <TileIcon icon={Paintbrush} /> },
		],
	},
	language: {
		storageKey: 'currentLang',
		titleKey: 'language.title',
		tile: { icon: <TileIcon icon={Languages} />, className: 'bg-system-purple' },
		valueTileClassName: flagTile,
		values: availableLanguages.map((value) => ({
			value,
			name: languages[value]?.name ?? value,
			icon: languages[value]?.flag,
		})),
	},
	temperature: {
		storageKey: 'currentTemp',
		titleKey: 'temperature',
		tile: { icon: <TileIcon icon={Thermometer} />, className: 'bg-system-orange' },
		valueTileClassName: blue,
		values: [
			{ value: 'celsius', labelKey: 'temperatureScale.celsius', icon: <CelsiusIcon /> },
			{ value: 'fahrenheit', labelKey: 'temperatureScale.fahrenheit', icon: <FahrenheitIcon /> },
		],
	},
	units: {
		storageKey: 'currentUnits',
		titleKey: 'units.title',
		tile: { icon: <TileIcon icon={Ruler} />, className: 'bg-system-teal' },
		valueTileClassName: blue,
		values: [
			{ value: 'metric', labelKey: 'units.metric', icon: <MillimetresIcon />, hint: ' - mm, km, kPa' },
			{ value: 'imperial', labelKey: 'units.imperial', icon: <InchesIcon />, hint: ' - in, mil, inHg' },
		],
	},
	aqi: {
		storageKey: 'currentAQI',
		titleKey: 'airquality.title',
		tile: { icon: <AirQualitySettingsIcon />, className: blue },
		valueTileClassName: flagTile,
		values: [
			{ value: 'EU', labelKey: 'airquality.european', icon: <EUFLag />, sectionKey: 'airquality.indexes' },
			{ value: 'US', labelKey: 'airquality.american', icon: <USAFlag />, sectionKey: 'airquality.indexes' },
			{
				value: 'pm25',
				labelKey: 'airquality.pm25',
				icon: <Pm25Icon />,
				shortName: 'PM2.5',
				tileClassName: blue,
				sectionKey: 'airquality.pollutants',
			},
			{
				value: 'pm10',
				labelKey: 'airquality.pm10',
				icon: <Pm10Icon />,
				shortName: 'PM10',
				tileClassName: blue,
				sectionKey: 'airquality.pollutants',
			},
			{
				value: 'o3',
				labelKey: 'airquality.ozone',
				icon: <OzoneIcon />,
				shortName: 'O3',
				tileClassName: blue,
				sectionKey: 'airquality.pollutants',
			},
			{
				value: 'no2',
				labelKey: 'airquality.no2',
				icon: <NitrogenDioxideIcon />,
				shortName: 'NO2',
				tileClassName: blue,
				sectionKey: 'airquality.pollutants',
			},
		],
	},
};

export const getSettingOption = (option: SettingOptionKey) => settingOptions[option];

export const isSettingOptionKey = (value: string): value is SettingOptionKey => Object.hasOwn(settingOptions, value);

export const optionLabel = (t: (key: string) => string, { labelKey, name }: SettingValue) =>
	labelKey ? t(labelKey) : (name ?? '');
