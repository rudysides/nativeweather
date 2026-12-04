import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { Separator } from './Separator';
import { Text } from './Text';

export interface ValueItem {
	name: string;
	value?: string;
	description?: string;
	className?: string;
	color?: string;
	leading?: ReactNode;
}

interface ValuesListProps {
	values: ValueItem[];
	showIndex?: boolean;
	valueClassName?: string;
}

interface IndexBadgeProps {
	position: number;
}

const IndexBadge = ({ position }: IndexBadgeProps) => {
	return (
		<View className="aspect-square w-8 items-center justify-center rounded-full bg-tertiary-system-background">
			<Text type="body" className="font-medium">
				{position}
			</Text>
		</View>
	);
};

interface ValueRowProps {
	item: ValueItem;
	index: number;
	showIndex: boolean;
	valueClassName?: string;
}

const ValueRow = ({ item, index, showIndex, valueClassName }: ValueRowProps) => {
	const { name, value, description, className, color, leading } = item;
	const indexBadge = showIndex && <IndexBadge position={index + 1} />;
	const nameClassName = clsx('font-semibold', valueClassName, className);
	const nameStyle = color ? { color } : undefined;

	return (
		<>
			{index > 0 && <Separator />}
			<View className="w-full flex-row items-center gap-4">
				{leading ?? indexBadge}
				<View className="flex-1">
					<Text type="body" className={nameClassName} style={nameStyle}>
						{name}
					</Text>
					{value && (
						<Text type="body" className="font-medium">
							{value}
						</Text>
					)}
					{description && <Text type="body">{description}</Text>}
				</View>
			</View>
		</>
	);
};

export const ValuesList = ({ values, showIndex = false, valueClassName }: ValuesListProps) => {
	return (
		<View className="gap-4">
			{values.map((item, index) => (
				<Fragment key={item.name}>
					<ValueRow item={item} index={index} showIndex={showIndex} valueClassName={valueClassName} />
				</Fragment>
			))}
		</View>
	);
};
