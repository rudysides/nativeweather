import type { City } from '@nativeweather/types';
import { useEffect, useRef, useState } from 'react';
import { type TextInputInstance, View } from 'react-native';
import { useCitySelection } from '@/hooks/useCitySelection';
import { CityList } from './CityList';
import { SearchField } from './SearchField';

export const HeaderSearch = () => {
	const { query, setQuery, cities, selectCity, removeCity, submit } = useCitySelection();
	const [focused, setFocused] = useState(false);
	const blurTimeout = useRef<number>(undefined);
	const inputRef = useRef<TextInputInstance>(null);

	useEffect(() => () => clearTimeout(blurTimeout.current), []);

	const showResults = focused && cities.length > 0;

	const onFocusChange = (isFocused: boolean) => {
		clearTimeout(blurTimeout.current);
		if (isFocused) setFocused(true);
		else blurTimeout.current = setTimeout(() => setFocused(false), 150);
	};

	const removeAndKeepOpen = (city: City) => {
		removeCity?.(city);
		inputRef.current?.focus();
	};

	return (
		<>
			<SearchField
				ref={inputRef}
				value={query}
				onChangeText={setQuery}
				onSubmit={() => void submit()}
				onFocusChange={onFocusChange}
			/>
			{showResults && (
				<View className="absolute top-full z-50 mt-3 w-full">
					<CityList cities={cities} onSelect={selectCity} onRemove={removeCity && removeAndKeepOpen} />
				</View>
			)}
		</>
	);
};
