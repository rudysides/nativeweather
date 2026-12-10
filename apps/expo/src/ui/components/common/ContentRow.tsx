import type { ReactNode } from 'react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { RoundView } from './RoundView';
import { Text } from './Text';

interface ContentRowProps {
	title: string;
	children: ReactNode;
	className?: string;
}

export const ContentRow = ({ title, children, className }: ContentRowProps) => {
	return (
		<View className={clsx('gap-2', className)}>
			<Text type="sectiontitle">{title}</Text>
			<RoundView className="px-4 py-3.5">{children}</RoundView>
		</View>
	);
};
