import { Stack } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable as NativePressable, ScrollView, View } from 'react-native';
import { clsx } from 'clsx';
import { HeaderTitle } from './HeaderTitle';
import { ModalHeader } from './ModalHeader';
import type { ModalHeaderProps } from './ModalHeader';

type ModalSize = 'default' | 'narrow' | 'medium' | 'wide';

const sizeClasses: Record<ModalSize, string> = {
	default: 'web:md:max-w-2xl web:lg:max-w-3xl',
	narrow: 'web:md:max-w-md web:lg:max-w-lg',
	medium: 'web:md:max-w-xl web:lg:max-w-2xl',
	wide: 'web:md:max-w-5xl',
};

interface ModalScreenProps extends Omit<ModalHeaderProps, 'native'> {
	children: ReactNode;
	stacked?: boolean;
	size?: ModalSize;
	fill?: boolean;
	tall?: boolean;
}

export const ModalScreen = ({
	children,
	stacked = false,
	size = 'default',
	fill = false,
	tall = false,
	...headerProps
}: ModalScreenProps) => {
	const native = Platform.OS === 'ios';
	const { header: title, icon, onClose } = headerProps;
	const header = <ModalHeader {...headerProps} native={native} />;
	const fixedHeader = fill ? header : <ModalHeader {...headerProps} toolbar={undefined} />;
	const headerTitle = icon ? () => <HeaderTitle icon={icon}>{title}</HeaderTitle> : undefined;
	const scrimClassName = clsx(
		'hidden web:absolute web:inset-0 web:cursor-default web:md:flex',
		!stacked && 'web:bg-scrim web:backdrop-blur-md'
	);
	const heightClassName = tall ? 'web:md:h-[90vh] web:md:max-h-[90vh]' : 'web:md:max-h-[91vh]';
	const panelClassName = clsx(
		'flex-1 bg-modal-background web:w-full web:md:flex-initial web:md:overflow-hidden web:md:rounded-3xl web:md:border web:md:border-hairline',
		heightClassName,
		sizeClasses[size],
		fill && 'web:md:h-[91vh]',
		!native && 'px-4 pt-4 dark:bg-system-background'
	);
	const fillClassName = clsx('flex-1 pb-4', native && 'px-4 pt-[14px]');
	const scrollContentClassName = clsx('pb-4', native && 'px-4 pt-[14px]');
	const scrollHeader = native ? header : headerProps.toolbar;

	return (
		<>
			{native && (
				<>
					<Stack.Screen
						options={{
							headerShown: true,
							title,
							headerTitle,
							headerBackButtonDisplayMode: 'minimal',
							headerTransparent: true,
							headerShadowVisible: false,
							scrollEdgeEffects: { top: 'soft' },
						}}
					/>
					<Stack.Toolbar placement="right">
						<Stack.Toolbar.Button icon="xmark" accessibilityLabel="Close" onPress={onClose} />
					</Stack.Toolbar>
				</>
			)}
			<View className="flex-1 web:fixed web:inset-0 web:z-60 web:items-center web:justify-center">
				{Platform.OS === 'web' && (
					<NativePressable onPress={onClose} accessibilityLabel="Close" className={scrimClassName} />
				)}
				<View className={panelClassName}>
					{!native && fixedHeader}
					{fill ? (
						<View className={fillClassName}>
							{native && header}
							{children}
						</View>
					) : (
						<ScrollView
							contentInsetAdjustmentBehavior="automatic"
							showsVerticalScrollIndicator={false}
							className="web:overscroll-contain"
							contentContainerClassName={scrollContentClassName}
						>
							{scrollHeader}
							{children}
						</ScrollView>
					)}
				</View>
			</View>
		</>
	);
};
