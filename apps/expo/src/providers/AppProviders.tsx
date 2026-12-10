import '@formatjs/intl-locale/polyfill.js';
import '@formatjs/intl-pluralrules/polyfill.js';
import '@formatjs/intl-pluralrules/locale-data/cs.js';
import '@formatjs/intl-pluralrules/locale-data/de.js';
import '@formatjs/intl-pluralrules/locale-data/en.js';
import '@formatjs/intl-pluralrules/locale-data/fr.js';
import '@formatjs/intl-pluralrules/locale-data/it.js';
import '@formatjs/intl-pluralrules/locale-data/pl.js';
import '@formatjs/intl-pluralrules/locale-data/zh.js';
import { initStorageDefaults, useStorageString } from '@/core';
import { availableLanguages, localeData, type Language } from '@/core/locales';
import { useWidgets } from '@/hooks/useWidgets';
import { Toaster } from '@/ui';
import { FormatIcu } from '@tolgee/format-icu';
import { Tolgee, TolgeeProvider } from '@tolgee/react';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import type { ReactNode } from 'react';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Uniwind, useUniwind } from 'uniwind';
import { useCssColors } from '@/ui/utils/useCssColors';

type ThemeSetting = 'system' | 'light' | 'dark';

const isLanguage = (value: string): value is Language => availableLanguages.some((language) => language === value);
const isThemeSetting = (value: string): value is ThemeSetting => ['system', 'light', 'dark'].includes(value);

interface I18nProviderProps {
	children: ReactNode;
}

const I18nProvider = ({ children }: I18nProviderProps) => {
	const [storedLanguage] = useStorageString('currentLang');
	const language = isLanguage(storedLanguage) ? storedLanguage : 'en-US';
	const [tolgee] = useState(() =>
		Tolgee()
			.use(FormatIcu())
			.init({ language, availableLanguages: [...availableLanguages], staticData: localeData })
	);

	useEffect(() => {
		void tolgee.changeLanguage(language);
	}, [tolgee, language]);

	return (
		<TolgeeProvider tolgee={tolgee} ssr={{ language, staticData: localeData }}>
			{children}
		</TolgeeProvider>
	);
};

interface AppThemeProviderProps {
	children: ReactNode;
}

const AppThemeProvider = ({ children }: AppThemeProviderProps) => {
	const [storedTheme] = useStorageString('currentTheme');
	const { theme } = useUniwind();
	const [background, card, text, border, primary] = useCssColors([
		'--color-screen-background',
		'--color-card-background',
		'--color-label',
		'--color-hairline',
		'--color-primary-blue',
	]);

	useLayoutEffect(() => {
		Uniwind.setTheme(isThemeSetting(storedTheme) ? storedTheme : 'system');
	}, [storedTheme]);

	const navigationTheme = useMemo(() => {
		const base = theme === 'dark' ? DarkTheme : DefaultTheme;
		const colors = {
			background: background ?? base.colors.background,
			card: card ?? base.colors.card,
			text: text ?? base.colors.text,
			border: border ?? base.colors.border,
			primary: primary ?? base.colors.primary,
		};

		return { ...base, colors: { ...base.colors, ...colors } };
	}, [theme, background, card, text, border, primary]);

	return <ThemeProvider value={navigationTheme}>{children}</ThemeProvider>;
};

const WidgetSync = () => {
	useWidgets();

	return null;
};

interface AppProvidersProps {
	children: ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
	useEffect(initStorageDefaults, []);

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<I18nProvider>
				<AppThemeProvider>
					{children}
					<WidgetSync />
					<Toaster />
				</AppThemeProvider>
			</I18nProvider>
		</GestureHandlerRootView>
	);
};
