import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useCitySelection } from '@/hooks/useCitySelection';
import { CityList } from './CityList';
import { SearchField } from './SearchField';

export const HeaderSearch = () => {
	const { query, setQuery, cities, selectCity, removeCity, submit } = useCitySelection();
	const [focused, setFocused] = useState(false);
	const blurTimeout = useRef<number>(undefined);

	useEffect(() => () => clearTimeout(blurTimeout.current), []);

	const showResults = focused && cities.length > 0;

	const onFocusChange = (isFocused: boolean) => {
		clearTimeout(blurTimeout.current);
		if (isFocused) setFocused(true);
		else blurTimeout.current = setTimeout(() => setFocused(false), 150);
	};

	return (
		<>
			<SearchField value={query} onChangeText={setQuery} onSubmit={() => void submit()} onFocusChange={onFocusChange} />
			{showResults && (
				<View className="absolute top-full z-50 mt-3 w-full">
					<CityList cities={cities} onSelect={selectCity} onRemove={removeCity} />
				</View>
			)}
		</>
	);
};
