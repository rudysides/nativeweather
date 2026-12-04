import { isTauri } from '@tauri-apps/api/core';
import { useSyncExternalStore } from 'react';
import { Platform, View } from 'react-native';
import { clsx } from 'clsx';
import { CardHeader } from '../common/CardHeader';
import { Pressable } from '../common/Pressable';
import { Text } from '../common/Text';
import type { MetricCardContent, MetricDefinition } from './types';

export type MetricLayout = 'column' | 'row' | 'day';

const browser = Platform.OS === 'web' && !isTauri();
const cells = {
	column: 'basis-[33.333%]',
	day: 'basis-[50%] md:basis-[25%]',
	row: browser ? 'basis-[50%] sm:basis-[25%] lg:basis-[16.666%]' : 'basis-[50%] sm:basis-[25%]',
	wide: browser ? 'basis-full sm:basis-[50%] lg:basis-[33.333%]' : 'basis-full sm:basis-[50%]',
	widensAtSm: clsx('aspect-square basis-[50%] sm:aspect-auto sm:basis-[50%]', browser && 'lg:basis-[33.333%]'),
};

const sixTiles = browser ? window.matchMedia('(width >= 70rem)') : undefined;

const subscribe = (onChange: () => void) => {
	sixTiles?.addEventListener('change', onChange);
	return () => sixTiles?.removeEventListener('change', onChange);
};

export const useSixTiles = () => useSyncExternalStore(subscribe, () => sixTiles?.matches ?? false);

const wideGap = 'gap-6 sm:gap-0';

const rowCell = (wide: boolean, squareOnPhones: boolean) => {
	if (!wide) return [cells.row, 'aspect-square'];
	return squareOnPhones ? cells.widensAtSm : cells.wide;
};

export const metricCellClassName = (
	layout: MetricLayout,
	{ wide = false, squareOnPhones = false, hiddenOnPhones = false } = {}
) =>
	clsx(
		'grow p-2',
		layout === 'row' ? rowCell(wide, squareOnPhones) : [cells[layout], 'aspect-square'],
		hiddenOnPhones && 'hidden sm:flex'
	);

interface MetricCardProps {
	definition: MetricDefinition;
	title: string;
	content: MetricCardContent;
	onPress: () => void;
	layout: MetricLayout;
}

export const MetricCard = ({
	definition: { Icon, wide, squareOnPhones, hiddenOnPhones },
	title,
	content,
	onPress,
	layout,
}: MetricCardProps) => (
	<View className={metricCellClassName(layout, { wide, squareOnPhones, hiddenOnPhones })}>
		<Pressable
			onPress={onPress}
			className={clsx(
				'grow justify-between rounded-3xl border border-hairline p-4',
				layout === 'row' && wide && !squareOnPhones && wideGap
			)}
		>
			<CardHeader icon={<Icon />} header={title} />
			{layout === 'column' && content.squareDescription ? (
				<Text type="body" numberOfLines={1}>
					{content.squareDescription}
				</Text>
			) : (
				<View className="min-w-0">
					{content.description && (
						<Text type="body" numberOfLines={1}>
							{content.description}
						</Text>
					)}
					{content.extra}
				</View>
			)}
			<Text type="data" className="w-full text-right" numberOfLines={1}>
				{content.value}
			</Text>
		</Pressable>
	</View>
);
