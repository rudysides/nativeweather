import { StyleSheet, View } from 'react-native';
import { clsx } from 'clsx';

interface SeparatorProps {
	className?: string;
}

export const Separator = ({ className }: SeparatorProps) => (
	<View
		className={clsx('h-px bg-separator', className)}
		style={{ transform: [{ scaleY: StyleSheet.hairlineWidth }] }}
	/>
);
