import { View } from 'react-native';
import { clsx } from 'clsx';

interface SeparatorProps {
	className?: string;
}

export const Separator = ({ className }: SeparatorProps) => {
	const separatorClassName = clsx('border-b border-separator', className);

	return <View className={separatorClassName} />;
};
