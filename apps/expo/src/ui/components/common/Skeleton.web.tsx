import { View } from 'react-native';
import { clsx } from 'clsx';

interface SkeletonProps {
	className?: string;
	fill?: boolean;
}

export const Skeleton = ({ className, fill = false }: SkeletonProps) => {
	const skeletonClassName = clsx('w-full animate-pulse rounded-3xl bg-skeleton', fill && 'flex-1', className);

	return <View className={skeletonClassName} />;
};
