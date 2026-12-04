import { Share } from '@/ui/components/icons/lucide';
import { Pressable } from 'react-native';

interface ShareButtonProps {
	label: string;
	onPress: () => void;
	color: string;
}

export const ShareButton = ({ label, onPress, color }: ShareButtonProps) => {
	return (
		<Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}>
			<Share size={28} color={color} />
		</Pressable>
	);
};
