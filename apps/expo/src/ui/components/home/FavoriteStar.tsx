import type { NormalizedData } from '@nativeweather/types';
import { Star, StarOff } from '@/ui/components/icons/lucide';
import { Pressable } from 'react-native';
import { useState } from 'react';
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
	const [hovered, setHovered] = useState(false);
	const fill = isFavorite !== hovered ? tint : 'transparent';
	const Icon = isFavorite && hovered ? StarOff : Star;
	const accessibilityLabel = label(isFavorite);

	return (
		<Pressable
			onPress={toggle}
			onHoverIn={() => setHovered(true)}
			onHoverOut={() => setHovered(false)}
			accessibilityRole="button"
			accessibilityLabel={accessibilityLabel}
			className={className}
		>
			<Icon size={28} color={tint} fill={fill} />
		</Pressable>
	);
};
