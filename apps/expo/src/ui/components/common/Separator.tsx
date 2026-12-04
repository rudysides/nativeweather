import { View } from 'react-native';
import { clsx } from 'clsx';

interface SeparatorProps {
	className?: string;
}

export const Separator = ({ className }: SeparatorProps) => (
	<View className={clsx('border-b border-separator', className)} />
);
