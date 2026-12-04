import type { City } from '@nativeweather/types';
import { Fragment } from 'react';
import { Pressable } from '../common/Pressable';
import { RoundView } from '../common/RoundView';
import { Separator } from '../common/Separator';
import { Text } from '../common/Text';

interface CityRowProps {
	city: City;
	onSelect: (city: City) => void;
}

const CityRow = ({ city, onSelect }: CityRowProps) => {
	const region = city.region || city.name;

	return (
		<Pressable onPress={() => onSelect(city)} className="w-full p-4">
			<Text type="body">{city.name}</Text>
			<Text type="caption" className="opacity-70">
				{region}
			</Text>
			<Text type="body">{city.country}</Text>
		</Pressable>
	);
};

interface CityListProps {
	cities: City[];
	onSelect: (city: City) => void;
}

export const CityList = ({ cities, onSelect }: CityListProps) => {
	if (cities.length === 0) return null;

	return (
		<RoundView>
			{cities.map((city, index) => (
				<Fragment key={`${city.name}-${city.region}-${city.country}-${index}`}>
					{index > 0 && <Separator className="mx-4" />}
					<CityRow city={city} onSelect={onSelect} />
				</Fragment>
			))}
		</RoundView>
	);
};
