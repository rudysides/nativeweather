import type { ReactNode } from 'react';
import { View } from 'react-native';
import { ErrorIcon } from '../icons/ui/ErrorIcon';
import { NotFoundIcon } from '../icons/ui/NotFoundIcon';
import { Text } from './Text';

type StatusIcon = 'notfound' | 'error';

interface StatusViewProps {
	icon: StatusIcon;
	title: string;
	message: string;
	children?: ReactNode;
}

const icons = { notfound: NotFoundIcon, error: ErrorIcon };

export const StatusView = ({ icon, title, message, children }: StatusViewProps) => {
	const Icon = icons[icon];

	return (
		<View role="status" className="w-full items-center gap-6 border border-amber-600">
			<View className="items-center gap-4">
				<Icon />
				<View className="max-w-md items-center gap-2">
					<Text type="herotitle" className="text-center font-semibold">
						{title}
					</Text>
					<Text type="body" className="text-center text-secondary-label">
						{message}
					</Text>
				</View>
			</View>
			{children && <View className="w-full max-w-md items-center gap-3">{children}</View>}
		</View>
	);
};
