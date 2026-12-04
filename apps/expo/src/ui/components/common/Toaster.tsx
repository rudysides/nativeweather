import { Check, Star, StarOff, X } from '@/ui/components/icons/lucide';
import { Toaster as CrispyToaster, toast } from 'crispy-toast';
import { Platform } from 'react-native';
import { useUniwind } from 'uniwind';
import { useCssColor, useCssColors } from '../../utils/useCssColors';

export { toast };

const offset = Platform.OS === 'web' ? 16 : 64;

interface FavoriteIconProps {
	size?: number;
}

const FavoriteIcon = ({ size }: FavoriteIconProps) => {
	const favorite = useCssColor('--color-favorite');
	return <Star size={size} color={favorite} fill={favorite} />;
};

interface UnfavoriteIconProps {
	size?: number;
}

const UnfavoriteIcon = ({ size }: UnfavoriteIconProps) => {
	const favorite = useCssColor('--color-favorite');
	return <StarOff size={size} color={favorite} />;
};

export const favoriteToast = (type: 'add' | 'remove', message: string) =>
	toast(message, { icon: type === 'add' ? FavoriteIcon : UnfavoriteIcon });

export const Toaster = () => {
	const { theme } = useUniwind();
	const [background, text, muted, border, success, error] = useCssColors([
		'--color-system-background',
		'--color-label',
		'--color-secondary-label',
		'--color-hairline',
		'--color-primary-blue',
		'--color-system-red',
	]);

	return (
		<CrispyToaster
			position="bottom-right"
			offset={offset}
			theme={theme === 'dark' ? 'dark' : 'light'}
			colors={{ background, text, muted, border, success, error }}
			icons={{ success: Check, error: X }}
		/>
	);
};
