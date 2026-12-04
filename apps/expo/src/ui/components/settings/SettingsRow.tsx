import { Check } from '@/ui/components/icons/lucide';
import type { LucideIcon } from '@/ui/components/icons/lucide';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { clsx } from 'clsx';
import { withUniwind } from 'uniwind';
import { useCssColor } from '../../utils/useCssColors';
import { Pressable } from '../common/Pressable';
import { Switch } from '../common/Switch';
import { Text } from '../common/Text';
import { ChevronIcon } from '../icons/ui/ChevronIcon';

const CheckIcon = withUniwind(Check);

interface TileIconProps {
	icon: LucideIcon;
}

export const TileIcon = ({ icon: Icon }: TileIconProps) => {
	const color = useCssColor('--color-ui-foreground');

	return <Icon size={20} color={color} />;
};

interface RowToggle {
	value: boolean;
	onChange: (value: boolean) => void;
}

interface TrailingProps {
	toggle?: RowToggle;
	selected?: boolean;
	value?: string;
}

const Trailing = ({ toggle, selected, value }: TrailingProps) => {
	const chevron = <ChevronIcon colorClassName="accent-label" size={26} />;

	if (toggle) return <Switch value={toggle.value} onValueChange={toggle.onChange} />;
	if (selected !== undefined) return selected && <CheckIcon colorClassName="accent-label" />;
	if (value === undefined) return chevron;

	return (
		<View className="flex-row items-center gap-1">
			<Text type="body" className="opacity-70">
				{value}
			</Text>
			{chevron}
		</View>
	);
};

const borderStyle = { borderBottomWidth: StyleSheet.hairlineWidth };

interface SettingsRowProps {
	icon: ReactNode;
	title: string;
	tileClassName?: string;
	value?: string;
	onPress?: () => void;
	toggle?: RowToggle;
	selected?: boolean;
	border?: boolean;
}

export const SettingsRow = ({
	icon,
	title,
	tileClassName = 'bg-primary-blue',
	value,
	onPress,
	toggle,
	selected,
	border = false,
}: SettingsRowProps) => {
	const rowClassName = clsx('w-full flex-row items-center justify-between pb-4', border && 'border-b border-separator');
	const rowStyle = border ? borderStyle : undefined;
	const tileClass = clsx('rounded-xl p-2', tileClassName);
	const row = (
		<View className={rowClassName} style={rowStyle}>
			<View className="flex-row items-center gap-3">
				<View className={tileClass}>{icon}</View>
				<Text type="body" className="font-semibold">
					{title}
				</Text>
			</View>
			<Trailing toggle={toggle} selected={selected} value={value} />
		</View>
	);

	if (toggle) return <View className="px-4 pt-4 select-none">{row}</View>;

	return (
		<Pressable onPress={onPress} accessibilityRole="button" className="px-4 pt-4 select-none">
			{row}
		</Pressable>
	);
};
