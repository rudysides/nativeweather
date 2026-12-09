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
	narrowsAtSm: clsx('basis-full sm:aspect-square sm:basis-[25%]', browser && 'lg:basis-[16.666%]'),
};

export const leadCellClassName = 'grow basis-[66.666%] p-2';

export const halfRowClassName = clsx('md:aspect-[2/1]', browser && 'lg:aspect-[3/1]');

const sixTiles = browser ? window.matchMedia('(width >= 70rem)') : undefined;

const subscribe = (onChange: () => void) => {
	sixTiles?.addEventListener('change', onChange);

	return () => sixTiles?.removeEventListener('change', onChange);
};

export const useSixTiles = () => useSyncExternalStore(subscribe, () => sixTiles?.matches ?? false);

const rowCell = (wide: boolean, squareOnPhones: boolean, wideOnPhones: boolean) => {
	if (wideOnPhones) return cells.narrowsAtSm;
	if (!wide) return clsx(cells.row, 'aspect-square');

	return squareOnPhones ? cells.widensAtSm : cells.wide;
};

export interface MetricCellOptions {
	wide?: boolean;
	squareOnPhones?: boolean;
	wideOnPhones?: boolean;
}

export const metricCellClassName = (
	layout: MetricLayout,
	{ wide = false, squareOnPhones = false, wideOnPhones = false }: MetricCellOptions = {}
) => {
	const cell = layout === 'row' ? rowCell(wide, squareOnPhones, wideOnPhones) : clsx(cells[layout], 'aspect-square');

	return clsx('grow p-2', cell);
};

interface MetricCardProps {
	definition: MetricDefinition;
	title: string;
	content: MetricCardContent;
	onPress: () => void;
	layout: MetricLayout;
}

export const MetricCard = ({ definition, title, content, onPress, layout }: MetricCardProps) => {
	const { Icon, wide, squareOnPhones, wideOnPhones } = definition;
	const squareExtra = layout === 'column' && content.squareExtra;
	const aside = !squareExtra && content.aside;
	const [, number = content.value, unit] = /^([\d.,:]+)(.*)$/.exec(content.value) ?? [];

	return (
		<View className={metricCellClassName(layout, { wide, squareOnPhones, wideOnPhones })}>
			<Pressable
				onPress={onPress}
				className={clsx(
					'grow justify-between rounded-3xl border border-hairline p-4',
					layout === 'row' && wide && !squareOnPhones && 'gap-6 sm:gap-0'
				)}
			>
				<View className={clsx('min-w-0 gap-2', aside && 'grow')}>
					<CardHeader icon={<Icon />} header={title} />
					<View className={clsx('flex-row items-center justify-between gap-3', aside && 'grow')}>
						<View className="min-w-0 flex-1">
							<Text type="data" numberOfLines={1}>
								{number}
								{unit && (
									<Text type="body" className="font-normal">
										{unit}
									</Text>
								)}
							</Text>
							{content.description && (
								<Text
									type="body"
									className={clsx('font-medium', content.descriptionClassName)}
									style={content.descriptionColor ? { color: content.descriptionColor } : undefined}
									numberOfLines={1}
								>
									{content.description}
								</Text>
							)}
						</View>
						{aside}
					</View>
				</View>
				{squareExtra || content.extra}
			</Pressable>
		</View>
	);
};
