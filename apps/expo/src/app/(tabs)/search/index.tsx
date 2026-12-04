import { CityList, desktopWidth, ScreenWrapper, SearchField, Text } from '@/ui';
import { isTauri } from '@tauri-apps/api/core';
import { useTranslate } from '@tolgee/react';
import { clsx } from 'clsx';
import { Platform, View } from 'react-native';
import { useCitySelection } from '@/hooks/useCitySelection';

const searchClassName = clsx('gap-4', desktopWidth);

export default function SearchScreen() {
	const { t } = useTranslate('common');
	const { query, setQuery, cities, selectCity, submit } = useCitySelection();
	const isWeb = Platform.OS === 'web';
	const autoFocus = isWeb && isTauri();

	return (
		<ScreenWrapper dismissKeyboard>
			<View className={searchClassName}>
				{isWeb && <Text type="screentitle">{t('search.title')}</Text>}
				<SearchField value={query} onChangeText={setQuery} onSubmit={() => void submit()} autoFocus={autoFocus} />
				<CityList cities={cities} onSelect={selectCity} />
			</View>
		</ScreenWrapper>
	);
}
