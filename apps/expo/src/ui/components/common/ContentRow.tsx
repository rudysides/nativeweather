import type { ReactNode } from 'react';
import { View } from 'react-native';
import { RoundView } from './RoundView';
import { Text } from './Text';

interface ContentRowProps {
	title: string;
	children: ReactNode;
	className?: string;
}

export const ContentRow = ({ title, children, className }: ContentRowProps) => {
	return (
		<View className={className}>
			<Text type="sectiontitle" className="pb-2">
				{title}
			</Text>
			<RoundView className="px-4 py-3">{children}</RoundView>
		</View>
	);
};
