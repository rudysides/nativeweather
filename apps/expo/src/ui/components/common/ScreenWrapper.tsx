import { createContext, use } from 'react';
import type { ReactElement, ReactNode } from 'react';
import type { RefreshControlProps } from 'react-native';
import { Platform, ScrollView, View } from 'react-native';
import { clsx } from 'clsx';

export const ScreenHeaderContext = createContext<ReactNode>(null);

interface ScreenWrapperProps {
	refreshControl?: ReactElement<RefreshControlProps>;
	overscrollColor?: string;
	dismissKeyboard?: boolean;
	centered?: boolean;
	children: ReactNode;
}

export const ScreenWrapper = ({
	refreshControl,
	overscrollColor,
	dismissKeyboard,
	centered,
	children,
}: ScreenWrapperProps) => {
	const bounce = Platform.OS === 'ios' && overscrollColor !== undefined;
	const header = use(ScreenHeaderContext);
	const pageScroll = Platform.OS === 'web' ? { dataSet: { pageScroll: '' } } : undefined;
	const contentClassName = clsx(
		'w-full max-w-page self-center px-4 pt-2 pb-4 web:max-md:pt-0',
		(bounce || centered) && 'grow',
		bounce && 'bg-screen-background',
		centered && 'justify-center'
	);
	const overscrollStyle = bounce ? { backgroundColor: overscrollColor } : undefined;
	const keyboardTaps = dismissKeyboard ? 'handled' : undefined;
	const keyboardDismissMode = dismissKeyboard ? 'on-drag' : undefined;

	return (
		<ScrollView
			{...pageScroll}
			contentInsetAdjustmentBehavior="automatic"
			contentContainerClassName={contentClassName}
			style={overscrollStyle}
			keyboardShouldPersistTaps={keyboardTaps}
			keyboardDismissMode={keyboardDismissMode}
			refreshControl={refreshControl}
		>
			{header}
			{children}
			{bounce && (
				<View pointerEvents="none" className="absolute inset-x-0 -bottom-[1000px] h-[1000px] bg-screen-background" />
			)}
		</ScrollView>
	);
};
