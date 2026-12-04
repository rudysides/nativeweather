import { useEffect, useState } from 'react';
import { Animated, View } from 'react-native';
import { clsx } from 'clsx';

interface SkeletonProps {
	className?: string;
	fill?: boolean;
}

export const Skeleton = ({ className, fill = false }: SkeletonProps) => {
	const [opacity] = useState(() => new Animated.Value(1));

	useEffect(() => {
		const timing = (toValue: number) => Animated.timing(opacity, { toValue, duration: 1000, useNativeDriver: true });
		const pulse = Animated.loop(Animated.sequence([timing(0.5), timing(1)]));
		pulse.start();

		return () => pulse.stop();
	}, [opacity]);

	const animatedStyle = fill ? { opacity, flexGrow: 1 } : { opacity };
	const skeletonClassName = clsx('w-full rounded-3xl bg-skeleton', fill && 'flex-1', className);

	return (
		<Animated.View style={animatedStyle}>
			<View className={skeletonClassName} />
		</Animated.View>
	);
};
