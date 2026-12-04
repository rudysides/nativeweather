import { View } from 'react-native';
import { clsx } from 'clsx';
import { Skeleton } from '../common/Skeleton';
import { getPrecipitationMetric } from './definitions/precipitation';
import { MetricCard, metricCellClassName, useSixTiles } from './MetricCard';
import type { MetricCellOptions, MetricLayout } from './MetricCard';
import { metricDefinitions } from './registry';
import type { MetricId } from './registry';
import type { MetricContext } from './types';
import { useMetricContext } from './useMetricContext';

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
}

export const MetricCards = ({ dayIndex, onOpen, column = false }: MetricCardsProps) => {
	const context = useMetricContext();
	const sixTiles = useSixTiles();

	if (!context) return null;

	const source = dayIndex ?? null;
	const layout: MetricLayout = column ? 'column' : source === null ? 'row' : 'day';
	const precipitation = getPrecipitationMetric(context.weather, source);
	const columnMetrics: MetricId[] = [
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
	const fourTileMetrics: MetricId[] = [
		precipitation,
		'wind',
		'uv',
		'range',
		'humidity',
		'pressure',
		'clouds',
		'sunrise',
		'sunset',
		'moon',
	];
	const dayMetrics: MetricId[] = [precipitation, 'wind', 'uv', 'range'];
	const rowMetrics = sixTiles ? sixTileMetrics : fourTileMetrics;
	const currentMetrics = column ? columnMetrics : rowMetrics;
	const metrics = source === null ? currentMetrics : dayMetrics;

	return (
		<View className="-m-2 flex-row flex-wrap">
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
const columnTiles = Array.from({ length: 9 }, () => square);
const wide: MetricCellOptions = { wide: true };
const uv: MetricCellOptions = { wide: true, squareOnPhones: true };
const clouds: MetricCellOptions = { hiddenOnPhones: true };
const squares = (length: number) => Array.from({ length }, () => square);
const sixTileRow = [...squares(4), uv, square, clouds, ...squares(2), wide];
const fourTileRow = [...squares(2), uv, ...squares(3), clouds, ...squares(2), wide];

interface SkeletonTileProps {
	tile: MetricCellOptions;
	layout: MetricLayout;
}

const SkeletonTile = ({ tile, layout }: SkeletonTileProps) => {
	const isWideRow = tile.wide && !tile.squareOnPhones;
	const tileClassName = clsx(metricCellClassName(layout, tile), isWideRow && 'aspect-[2/1]');

	return (
		<View className={tileClassName}>
			<Skeleton fill />
		</View>
	);
};

interface MetricCardsSkeletonProps {
	column?: boolean;
}

export const MetricCardsSkeleton = ({ column = false }: MetricCardsSkeletonProps) => {
	const sixTiles = useSixTiles();
	const rowTiles = sixTiles ? sixTileRow : fourTileRow;
	const tiles = column ? columnTiles : rowTiles;
	const layout = column ? 'column' : 'row';

	return (
		<View className="-m-2 flex-row flex-wrap">
			{tiles.map((tile, index) => (
				<SkeletonTile key={index} tile={tile} layout={layout} />
			))}
		</View>
	);
};
