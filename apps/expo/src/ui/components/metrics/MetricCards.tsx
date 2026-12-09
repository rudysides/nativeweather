import type { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { clsx } from 'clsx';
import { Skeleton } from '../common/Skeleton';
import { getPrecipitationMetric } from './definitions/precipitation';
import { leadCellClassName, MetricCard, metricCellClassName, useSixTiles } from './MetricCard';
import type { MetricCellOptions, MetricLayout } from './MetricCard';
import { metricDefinitions } from './registry';
import type { MetricId } from './registry';
import type { MetricContext } from './types';
import { useMetricContext } from './useMetricContext';

const usePhone = () => useWindowDimensions().width < 736;

interface MetricTileProps {
	metric: MetricId;
	context: MetricContext;
	dayIndex?: number;
	layout: MetricLayout;
	onOpen: (metric: MetricId, day?: number) => void;
}

const MetricTile = ({ metric, context, dayIndex, layout, onOpen }: MetricTileProps) => {
	const definition = metricDefinitions[metric];
	const title = context.t(definition.titleKey);
	const content = definition.card(context, dayIndex ?? null);
	const day = definition.usesDate ? (dayIndex ?? 0) : undefined;

	return (
		<MetricCard
			definition={definition}
			title={title}
			content={content}
			onPress={() => onOpen(metric, day)}
			layout={layout}
		/>
	);
};

interface MetricCardsProps {
	dayIndex?: number;
	onOpen: (metric: MetricId, day?: number) => void;
	column?: boolean;
	lead?: ReactNode;
}

export const MetricCards = ({ dayIndex, onOpen, column = false, lead }: MetricCardsProps) => {
	const context = useMetricContext();
	const sixTiles = useSixTiles();
	const phone = usePhone();

	if (!context) return null;

	const source = dayIndex ?? null;
	const layout: MetricLayout = column ? 'column' : source === null ? 'row' : 'day';
	const precipitation = getPrecipitationMetric(context.weather, source);
	const columnMetrics: MetricId[] = [
		'clouds',
		precipitation,
		'wind',
		'uv',
		'range',
		'humidity',
		'pressure',
		'sunrise',
		'sunset',
		'moon',
	];
	const sixTileMetrics: MetricId[] = [
		precipitation,
		'wind',
		'range',
		'humidity',
		'uv',
		'pressure',
		'clouds',
		'sunrise',
		'sunset',
		'moon',
	];
	const sunMetrics: MetricId[] = phone ? ['sunrise', 'sunset', 'clouds'] : ['clouds', 'sunrise', 'sunset'];
	const fourTileMetrics: MetricId[] = [
		precipitation,
		'wind',
		'uv',
		'range',
		'humidity',
		'pressure',
		...sunMetrics,
		'moon',
	];
	const dayMetrics: MetricId[] = [precipitation, 'wind', 'uv', 'range'];
	const rowMetrics = sixTiles ? sixTileMetrics : fourTileMetrics;
	const currentMetrics = column ? columnMetrics : rowMetrics;
	const metrics = source === null ? currentMetrics : dayMetrics;

	return (
		<View className="-m-2 flex-row flex-wrap">
			{column && lead && <View className={leadCellClassName}>{lead}</View>}
			{metrics.map((metric) => (
				<MetricTile
					key={metric}
					metric={metric}
					context={context}
					dayIndex={dayIndex}
					layout={layout}
					onOpen={onOpen}
				/>
			))}
		</View>
	);
};

const square: MetricCellOptions = {};
const wide: MetricCellOptions = { wide: true };
const uv: MetricCellOptions = { wide: true, squareOnPhones: true };
const clouds: MetricCellOptions = { wideOnPhones: true };
const squares = (length: number) => Array.from({ length }, () => square);
const sixTileRow = [...squares(4), uv, square, clouds, ...squares(2), wide];
const fourTileRow = [...squares(2), uv, ...squares(3), clouds, ...squares(2), wide];
const phoneRow = [...squares(2), uv, ...squares(5), clouds, wide];

interface SkeletonTileProps {
	tile: MetricCellOptions;
	layout: MetricLayout;
}

const SkeletonTile = ({ tile, layout }: SkeletonTileProps) => {
	const isWideRow = tile.wide && !tile.squareOnPhones;

	return (
		<View className={clsx(metricCellClassName(layout, tile), isWideRow && 'aspect-[2/1]')}>
			<Skeleton fill />
		</View>
	);
};

interface MetricCardsSkeletonProps {
	column?: boolean;
}

export const MetricCardsSkeleton = ({ column = false }: MetricCardsSkeletonProps) => {
	const sixTiles = useSixTiles();
	const phone = usePhone();
	const rowTiles = sixTiles ? sixTileRow : phone ? phoneRow : fourTileRow;
	const tiles = column ? squares(10) : rowTiles;
	const layout = column ? 'column' : 'row';

	return (
		<View className="-m-2 flex-row flex-wrap">
			{column && (
				<View className={leadCellClassName}>
					<Skeleton fill />
				</View>
			)}
			{tiles.map((tile, index) => (
				<SkeletonTile key={index} tile={tile} layout={layout} />
			))}
		</View>
	);
};
