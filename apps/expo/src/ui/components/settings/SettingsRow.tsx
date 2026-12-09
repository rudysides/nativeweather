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
	pressable: boolean;
}

const Trailing = ({ toggle, selected, value, pressable }: TrailingProps) => {
	const chevron = pressable && <ChevronIcon colorClassName="accent-label" size={26} />;

	if (toggle) return <Switch value={toggle.value} onValueChange={toggle.onChange} />;
	if (selected !== undefined) return selected && <CheckIcon colorClassName="accent-label" />;
	if (value === undefined) return chevron;

	return (
		<View className="min-w-0 shrink flex-row items-center gap-1">
			<Text type="body" className="shrink opacity-70" numberOfLines={1}>
				{value}
			</Text>
			{chevron}
		</View>
	);
};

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
	const row = (
		<View
			className={clsx('w-full flex-row items-center justify-between gap-3 pb-4', border && 'border-b border-separator')}
			style={border ? { borderBottomWidth: StyleSheet.hairlineWidth } : undefined}
		>
			<View className="shrink-0 flex-row items-center gap-3">
				<View className={clsx('rounded-xl p-2', tileClassName)}>{icon}</View>
				<Text type="body" className="font-semibold">
					{title}
				</Text>
			</View>
			<Trailing toggle={toggle} selected={selected} value={value} pressable={Boolean(onPress)} />
		</View>
	);

	if (toggle || !onPress) return <View className="px-4 pt-4 select-none">{row}</View>;

	return (
		<Pressable onPress={onPress} accessibilityRole="button" className="px-4 pt-4 select-none">
			{row}
		</Pressable>
	);
};
