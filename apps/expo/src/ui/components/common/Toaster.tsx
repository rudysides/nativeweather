import { Check, Star, StarOff, X } from '@/ui/components/icons/lucide';
import { Toaster as CrispyToaster, toast } from 'crispy-toast';
import { Platform } from 'react-native';
import { useUniwind } from 'uniwind';
import { useCssColor, useCssColors } from '../../utils/useCssColors';

export { toast };

const offset = Platform.OS === 'web' ? 16 : 64;

const toastStyle = { borderRadius: 24, boxShadow: '0 8px 24px rgb(0 0 0 / 0.15)' };

const toastIcons = { success: Check, error: X };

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

export const favoriteToast = (type: 'add' | 'remove', message: string) => {
	const icon = type === 'add' ? FavoriteIcon : UnfavoriteIcon;

	toast(message, { icon });
};

export const Toaster = () => {
	const { theme } = useUniwind();
	const [background, text, muted, border, success, error] = useCssColors([
		'--color-toast-background',
		'--color-label',
		'--color-secondary-label',
		'--color-hairline',
		'--color-primary-blue',
		'--color-system-red',
	]);
	const toasterTheme = theme === 'dark' ? 'dark' : 'light';
	const colors = { background, text, muted, border, success, error };

	return (
		<CrispyToaster
			position="bottom-right"
			offset={offset}
			theme={toasterTheme}
			colors={colors}
			icons={toastIcons}
			toastStyle={toastStyle}
		/>
	);
};
