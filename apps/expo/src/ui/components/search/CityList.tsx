import type { City } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { clsx } from 'clsx';
import { Fragment } from 'react';
import { Pressable as NativePressable, View } from 'react-native';
import { withUniwind } from 'uniwind';
import { X } from '@/ui/components/icons/lucide';
import { Pressable } from '../common/Pressable';
import { RoundView } from '../common/RoundView';
import { Separator } from '../common/Separator';
import { Text } from '../common/Text';

const RemoveIcon = withUniwind(X);

interface CityRowProps {
	city: City;
	onSelect: (city: City) => void;
	onRemove?: (city: City) => void;
}

const CityRow = ({ city, onSelect, onRemove }: CityRowProps) => {
	const { t } = useTranslate('common');
	const region = city.region || city.name;

	return (
		<View className="w-full">
			<Pressable onPress={() => onSelect(city)} className={clsx('px-4 py-3.5', onRemove && 'pr-12')}>
				<Text type="body">{city.name}</Text>
				<Text type="caption" className="opacity-70">
					{region}
				</Text>
				<Text type="body">{city.country}</Text>
			</Pressable>
			{onRemove && (
				<NativePressable
					onPress={() => onRemove(city)}
					accessibilityLabel={t('favorites.delete')}
					className="absolute inset-y-0 right-0 justify-center px-4 active:opacity-50 web:cursor-pointer web:hover:opacity-50"
				>
					<RemoveIcon size={20} colorClassName="accent-secondary-label" />
				</NativePressable>
			)}
		</View>
	);
};

interface CityListProps {
	cities: City[];
	onSelect: (city: City) => void;
	onRemove?: (city: City) => void;
}

export const CityList = ({ cities, onSelect, onRemove }: CityListProps) => {
	if (cities.length === 0) return null;

	return (
		<RoundView>
			{cities.slice(0, 5).map((city, index) => (
				<Fragment key={`${city.name}-${city.region}-${city.country}-${index}`}>
					{index > 0 && <Separator className="mx-4" />}
					<CityRow city={city} onSelect={onSelect} onRemove={onRemove} />
				</Fragment>
			))}
		</RoundView>
	);
};
