import type { NormalizedData } from '@nativeweather/types';
import { Star } from '@/ui/components/icons/lucide';
import { Pressable } from 'react-native';
import { useCssColor } from '../../utils/useCssColors';
import { useFavoriteToggle } from '@/hooks/useFavoriteToggle';

interface FavoriteStarProps {
	weather: NormalizedData;
	color?: string;
	className?: string;
}

export const FavoriteStar = ({ weather, color, className }: FavoriteStarProps) => {
	const favorite = useCssColor('--color-favorite');
	const { isFavorite, label, toggle } = useFavoriteToggle(weather);
	const tint = color ?? favorite;
	const fill = isFavorite ? tint : 'transparent';
	const accessibilityLabel = label(isFavorite);

	return (
		<Pressable
			onPress={toggle}
			accessibilityRole="button"
			accessibilityLabel={accessibilityLabel}
			className={className}
		>
			<Star size={30} color={tint} fill={fill} />
		</Pressable>
	);
};
