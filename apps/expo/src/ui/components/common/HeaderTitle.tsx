import type { ReactNode } from 'react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { Text } from './Text';

interface HeaderTitleProps {
	children: string;
	icon?: ReactNode;
	className?: string;
}

export const HeaderTitle = ({ children, icon, className }: HeaderTitleProps) => {
	return (
		<View className="flex-row items-center gap-2">
			{icon}
			<Text type="title" numberOfLines={1} className={clsx('text-[17px]', className)}>
				{children}
			</Text>
		</View>
	);
};
