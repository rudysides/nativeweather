import { useTranslate } from '@tolgee/react';
import { Search, Settings } from '@/ui/components/icons/lucide';
import type { ReactNode } from 'react';
import { Pressable as NativePressable, ScrollView, View } from 'react-native';
import { clsx } from 'clsx';
import { withUniwind } from 'uniwind';
import { Pressable } from '../common/Pressable';
import { ScreenHeaderContext } from '../common/ScreenWrapper';
import { NativeWeatherLogo } from '../icons/logos/NativeWeatherLogo';

const SearchIcon = withUniwind(Search);
const SettingsIcon = withUniwind(Settings);

interface DesktopShellProps {
	sidebar: ReactNode;
	onOpenHome: () => void;
	onOpenSearch: () => void;
	onOpenSettings: () => void;
	children: ReactNode;
}

interface IconButtonProps {
	children: ReactNode;
	label: string;
	onPress: () => void;
	className?: string;
}

const IconButton = ({ children, label, onPress, className }: IconButtonProps) => {
	const buttonClassName = clsx('size-10 items-center justify-center rounded-full border border-hairline', className);

	return (
		<Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} className={buttonClassName}>
			{children}
		</Pressable>
	);
};

const overlayTitleBar = typeof navigator !== 'undefined' && (navigator.userAgent?.includes('Mac') ?? false);

const dragRegion = { dataSet: { tauriDragRegion: 'deep' } };

const titleBarClassName = clsx(
	'flex-row items-center justify-between px-4 py-4 lg:px-5 xl:px-6',
	overlayTitleBar && 'pt-10'
);

const contentHeader = <View className="h-2" />;

export const DesktopShell = ({ sidebar, onOpenHome, onOpenSearch, onOpenSettings, children }: DesktopShellProps) => {
	const { t } = useTranslate('common');
	const logo = (
		<Pressable onPress={onOpenHome} accessibilityRole="link" className="bg-transparent">
			<NativeWeatherLogo colorClassName="accent-label" />
		</Pressable>
	);
	const settingsButton = (
		<IconButton label={t('tab.settings')} onPress={onOpenSettings}>
			<SettingsIcon colorClassName="accent-label" size={22} />
		</IconButton>
	);

	return (
		<View className="flex-1 flex-row bg-screen-background">
			<View className="w-85 border-r border-hairline bg-sidebar-background lg:w-96 xl:w-112">
				<View {...dragRegion} className={titleBarClassName}>
					{logo}
					{settingsButton}
				</View>
				<ScrollView className="flex-1" contentContainerClassName="gap-4 px-4 lg:px-5 xl:px-6 pb-20">
					{sidebar}
				</ScrollView>
				<View className="absolute right-4 bottom-4">
					<NativePressable
						onPress={onOpenSearch}
						accessibilityRole="button"
						accessibilityLabel={t('tab.search')}
						className="size-12 items-center justify-center rounded-full bg-primary-blue active:opacity-80 web:cursor-pointer web:hover:opacity-90"
					>
						<SearchIcon colorClassName="accent-ui-foreground" size={24} />
					</NativePressable>
				</View>
			</View>
			<View className="flex-1">
				<ScreenHeaderContext value={contentHeader}>{children}</ScreenHeaderContext>
			</View>
			{overlayTitleBar && <View {...dragRegion} className="absolute inset-x-0 top-0 h-7" />}
		</View>
	);
};
