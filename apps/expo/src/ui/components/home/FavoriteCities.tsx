import { getCityRegion } from '@/core';
import type { FavoriteCity } from '@/core';
import type { City } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { Check, Trash2 } from '@/ui/components/icons/lucide';
import { useState } from 'react';
import { Pressable as NativePressable, View } from 'react-native';
import { withUniwind } from 'uniwind';
import { CardSkeleton } from '../common/CardSkeleton';
import { Pressable } from '../common/Pressable';
import { RoundView } from '../common/RoundView';
import { Text } from '../common/Text';
import { EditIcon } from '../icons/ui/EditIcon';
import { CityWeatherCard, cityCardGrid } from './CityWeatherCard';

const CheckIcon = withUniwind(Check);
const TrashIcon = withUniwind(Trash2);

interface FavoritesState {
	favoritesData: FavoriteCity[];
	favoriteCount: number;
	loading: boolean;
}

interface FavoriteCitiesProps {
	favorites: FavoritesState;
	onOpen: (city: City) => void;
	onRemove: (city: City) => void;
	gridClassName?: string;
}

interface FavoriteCardProps extends FavoriteCity {
	editing: boolean;
	onOpen: (city: City) => void;
	onRemove: (city: City) => void;
}

const FavoriteCard = ({ city, weather, editing, onOpen, onRemove }: FavoriteCardProps) => {
	const { t } = useTranslate('common');
	const region = getCityRegion(city);

	return (
		<View>
			<CityWeatherCard name={city.name} region={region} weather={weather} onPress={() => onOpen(city)} />
			{editing && (
				<NativePressable
					onPress={() => onRemove(city)}
					accessibilityRole="button"
					accessibilityLabel={t('favorites.delete')}
					className="absolute right-0 -bottom-2 rounded-full bg-system-red p-1 web:cursor-pointer web:hover:opacity-80"
				>
					<TrashIcon colorClassName="accent-ui-foreground" size={22} />
				</NativePressable>
			)}
		</View>
	);
};

export const FavoriteCities = ({ favorites, onOpen, onRemove, gridClassName = cityCardGrid }: FavoriteCitiesProps) => {
	const { t } = useTranslate('common');
	const [editing, setEditing] = useState(false);
	const { favoritesData, favoriteCount, loading } = favorites;
	const isEmpty = favoritesData.length === 0;
	const emptyMessage = t(favoriteCount > 0 ? 'favorites.error' : 'favorites.nosaved');
	const skeletons = loading && isEmpty ? Array.from({ length: favoriteCount }, (_, index) => index) : [];
	const toggleEditing = () => setEditing((isEditing) => !isEditing);

	return (
		<View className="gap-2">
			<View className="min-h-10 flex-row items-center justify-between">
				<Text type="sectiontitle">{t('favorites.title')}</Text>
				{favoriteCount > 0 && (
					<Pressable
						onPress={toggleEditing}
						accessibilityRole="button"
						className="items-center justify-center rounded-full border border-hairline p-1.5"
					>
						{editing ? (
							<CheckIcon colorClassName="accent-label" size={24} />
						) : (
							<EditIcon colorClassName="accent-label" />
						)}
					</Pressable>
				)}
			</View>
			{isEmpty && !loading && (
				<RoundView className="w-full items-center px-4 py-3">
					<Text type="body" className="text-center">
						{emptyMessage}
					</Text>
				</RoundView>
			)}
			<View className={gridClassName}>
				{skeletons.map((index) => (
					<CardSkeleton key={index} />
				))}
				{favoritesData.map(({ city, weather }) => (
					<FavoriteCard
						key={`${city.name}-${city.region}-${city.country}`}
						city={city}
						weather={weather}
						editing={editing}
						onOpen={onOpen}
						onRemove={onRemove}
					/>
				))}
			</View>
		</View>
	);
};
