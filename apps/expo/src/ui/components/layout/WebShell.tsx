import { ScreenHeaderContext } from '../common/ScreenWrapper';
import { NativeWeatherLogo } from '../icons/logos/NativeWeatherLogo';
import { Squash as Hamburger } from 'hamburger-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { clsx } from 'clsx';
import { useCssColor } from '../../utils/useCssColors';

interface WebShellProps {
	search: ReactNode;
	drawer: ReactNode;
	onOpenHome: () => void;
	children: ReactNode;
}

export const WebShell = ({ search, drawer, onOpenHome, children }: WebShellProps) => {
	const [open, setOpen] = useState(false);
	const label = useCssColor('--color-label');
	const header = (
		<>
			<View className="z-10 w-full flex-row flex-wrap items-center justify-between pb-3 md:flex-nowrap min-[104rem]:gap-4">
				<View className="order-1 items-start md:flex-1">
					<Pressable onPress={onOpenHome} accessibilityRole="link" className="web:cursor-pointer">
						<NativeWeatherLogo colorClassName="accent-label" />
					</Pressable>
				</View>
				<View className="z-10 order-3 w-full md:order-2 md:w-auto md:flex-2 md:px-1 xl:flex-1 min-[104rem]:px-0">
					<View className="relative mx-auto w-full md:max-w-xl min-[104rem]:max-w-none">{search}</View>
				</View>
				<View className="order-2 items-end md:flex-1">
					<View className="-mr-2">
						<Hamburger toggled={open} toggle={setOpen} size={22} color={label} label="Menu" />
					</View>
				</View>
			</View>
		</>
	);

	return (
		<View className="flex-1 bg-screen-background">
			<View className="flex-1">
				<ScreenHeaderContext value={header}>{children}</ScreenHeaderContext>
			</View>
			<Pressable
				onPress={() => setOpen(false)}
				accessibilityLabel="Close"
				className={clsx(
					'fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ease-out max-md:hidden dark:bg-black/60',
					open ? 'opacity-100' : 'pointer-events-none opacity-0'
				)}
			/>
			<View
				aria-hidden={!open}
				className={clsx(
					'fixed top-0 right-0 bottom-0 z-50 w-full bg-screen-background transition-transform duration-300 ease-out md:w-85',
					open ? 'translate-x-0' : 'translate-x-full'
				)}
			>
				<View className="absolute top-0 right-2 z-10 md:top-2">
					<Hamburger toggled={open} toggle={setOpen} size={22} color={label} label="Close" />
				</View>
				<ScrollView className="flex-1" contentContainerClassName="px-4 pt-14 pb-4">
					{drawer}
				</ScrollView>
			</View>
		</View>
	);
};
