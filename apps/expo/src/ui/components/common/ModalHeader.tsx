import { ChevronLeft, X } from '@/ui/components/icons/lucide';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';
import { Pressable } from './Pressable';
import { Text } from './Text';

const ChevronLeftIcon = withUniwind(ChevronLeft);
const CloseIcon = withUniwind(X);

export interface ModalHeaderProps {
	header: string;
	icon?: ReactNode;
	subHeader?: ReactNode;
	onBack?: () => void;
	onClose?: () => void;
	toolbar?: ReactNode;
	native?: boolean;
}

const iconButton = 'rounded-full border border-hairline p-1.5';

interface NativeModalHeaderProps {
	subHeader?: ReactNode;
	toolbar?: ReactNode;
}

const NativeModalHeader = ({ subHeader, toolbar }: NativeModalHeaderProps) => {
	return (
		<View>
			{subHeader && (
				<Text type="body" className="pb-4">
					{subHeader}
				</Text>
			)}
			{toolbar}
		</View>
	);
};

export const ModalHeader = ({
	header,
	icon,
	subHeader,
	onBack,
	onClose,
	toolbar,
	native = false,
}: ModalHeaderProps) => {
	if (native) return <NativeModalHeader subHeader={subHeader} toolbar={toolbar} />;

	return (
		<View>
			<View className="flex-row items-center justify-between gap-2 pb-4">
				<View className="flex-1 gap-1">
					<View className="min-w-0 flex-row items-center gap-2">
						{onBack ? (
							<Pressable onPress={onBack} accessibilityLabel="Back" className={iconButton}>
								<ChevronLeftIcon colorClassName="accent-label" size={24} />
							</Pressable>
						) : (
							icon
						)}
						<Text type="title" className="min-w-0 flex-1" numberOfLines={1} onPress={onBack} suppressHighlighting>
							{header}
						</Text>
					</View>
					{subHeader && <Text type="body">{subHeader}</Text>}
				</View>
				{onClose && (
					<Pressable onPress={onClose} accessibilityLabel="Close" className={iconButton}>
						<CloseIcon colorClassName="accent-label" size={24} />
					</Pressable>
				)}
			</View>
			{toolbar}
		</View>
	);
};
