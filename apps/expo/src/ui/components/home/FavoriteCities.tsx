import { getCityRegion } from '@/core';
import type { FavoriteCity } from '@/core';
import type { City } from '@nativeweather/types';
import { useTranslate } from '@tolgee/react';
import { ArrowUpDown, Check, Minus } from '@/ui/components/icons/lucide';
import { useState } from 'react';
import { clsx } from 'clsx';
import { Platform, Pressable as NativePressable, useWindowDimensions, View } from 'react-native';
import Sortable from 'react-native-sortables';
import { withUniwind } from 'uniwind';
import { CardSkeleton } from '../common/CardSkeleton';
import { Pressable } from '../common/Pressable';
import { Text } from '../common/Text';
import { EditIcon } from '../icons/ui/EditIcon';
import { CityWeatherCard, cityCardGrid } from './CityWeatherCard';

const CheckIcon = withUniwind(Check);
const MinusIcon = withUniwind(Minus);
const ReorderIcon = withUniwind(ArrowUpDown);

interface FavoritesState {
	favoritesData: FavoriteCity[];
	favoriteCount: number;
	loading: boolean;
	handleReorder: (data: FavoriteCity[]) => void;
}

interface FavoriteCitiesProps {
	favorites: FavoritesState;
	onOpen: (city: City) => void;
	onRemove: (city: City) => void;
	gridClassName?: string;
	columns?: number;
	editButtonClassName?: string;
}

interface FavoriteCardProps extends FavoriteCity {
	editing: boolean;
	sortable?: boolean;
	onOpen: (city: City) => void;
	onRemove: (city: City) => void;
}

const getResponsiveColumns = (width: number) => {
	if (Platform.OS !== 'web') return 1;
	if (width >= 1664) return 4;
	if (width >= 1120) return 3;

	return width >= 768 ? 2 : 1;
};

const getCityKey = ({ city }: FavoriteCity) => `${city.name}-${city.region}-${city.country}`;

const FavoriteCard = ({ city, weather, editing, sortable, onOpen, onRemove }: FavoriteCardProps) => {
	const { t } = useTranslate('common');
	const region = getCityRegion(city);

	const handle = (
		<Sortable.Handle>
			<View
				accessibilityLabel={t('favorites.reorder')}
				className="size-20 items-center justify-center web:cursor-grab web:active:cursor-grabbing"
			>
				<ReorderIcon colorClassName="accent-white" size={32} />
			</View>
		</Sortable.Handle>
	);

	return (
		<View>
			<CityWeatherCard
				name={city.name}
				region={region}
				weather={weather}
				onPress={() => !editing && onOpen(city)}
				accessory={editing && sortable ? handle : undefined}
			/>
			{editing && (
				<NativePressable
					onPress={() => onRemove(city)}
					hitSlop={10}
					accessibilityRole="button"
					accessibilityLabel={t('favorites.delete')}
					className="absolute -top-2 left-0 rounded-full bg-system-red p-1 web:cursor-pointer web:hover:brightness-90"
				>
					<MinusIcon colorClassName="accent-white" size={18} strokeWidth={3} />
				</NativePressable>
			)}
		</View>
	);
};

export const FavoriteCities = ({
	favorites,
	onOpen,
	onRemove,
	gridClassName = cityCardGrid,
	columns,
	editButtonClassName = 'border border-hairline',
}: FavoriteCitiesProps) => {
	const { t } = useTranslate('common');
	const { width } = useWindowDimensions();
	const [editing, setEditing] = useState(false);
	const { favoritesData, favoriteCount, loading, handleReorder } = favorites;
	const isEmpty = favoritesData.length === 0;
	const emptyMessage = t(favoriteCount > 0 ? 'favorites.error' : 'favorites.nosaved');
	const skeletons = loading && isEmpty ? Array.from({ length: favoriteCount }, (_, index) => index) : [];
	const toggleEditing = () => setEditing((isEditing) => !isEditing);

	if (editing && favoriteCount === 0) setEditing(false);

	return (
		<View className="gap-2">
			<View className="min-h-10 flex-row items-center justify-between">
				<Text type="sectiontitle">{t('favorites.title')}</Text>
				{favoriteCount > 0 && (
					<Pressable
						onPress={toggleEditing}
						accessibilityRole="button"
						className={clsx('items-center justify-center rounded-full p-1.5', editButtonClassName)}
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
				<View className="w-full items-center px-4 py-3.5">
					<Text type="body" className="text-center">
						{emptyMessage}
					</Text>
				</View>
			)}
			{editing ? (
				<Sortable.Grid
					data={favoritesData}
					keyExtractor={getCityKey}
					columns={columns ?? getResponsiveColumns(width)}
					rowGap={16}
					columnGap={16}
					customHandle
					onDragEnd={({ data }) => handleReorder(data)}
					renderItem={({ item }) => (
						<FavoriteCard {...item} editing sortable={favoriteCount > 1} onOpen={onOpen} onRemove={onRemove} />
					)}
				/>
			) : (
				<View className={gridClassName}>
					{skeletons.map((index) => (
						<CardSkeleton key={index} />
					))}
					{favoritesData.map((item) => (
						<FavoriteCard key={getCityKey(item)} {...item} editing={false} onOpen={onOpen} onRemove={onRemove} />
					))}
				</View>
			)}
		</View>
	);
};
