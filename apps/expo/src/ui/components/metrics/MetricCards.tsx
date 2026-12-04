import { View } from 'react-native';
import { clsx } from 'clsx';
import { Skeleton } from '../common/Skeleton';
import { getPrecipitationMetric } from './definitions/precipitation';
import { MetricCard, metricCellClassName, useSixTiles } from './MetricCard';
import type { MetricLayout } from './MetricCard';
import { metricDefinitions } from './registry';
import type { MetricId } from './registry';
import { useMetricContext } from './useMetricContext';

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
			{metrics.map((metric) => {
				const definition = metricDefinitions[metric];
				return (
					<MetricCard
						key={metric}
						definition={definition}
						title={context.t(definition.titleKey)}
						content={definition.card(context, source)}
						onPress={() => onOpen(metric, definition.usesDate ? (dayIndex ?? 0) : undefined)}
						layout={layout}
					/>
				);
			})}
		</View>
	);
};

const square = {};
const columnTiles = Array.from({ length: 9 }, () => square);
const wide = { wide: true };
const uv = { wide: true, squareOnPhones: true };
const clouds = { hiddenOnPhones: true };
const squares = (length: number) => Array.from({ length }, () => square);
const sixTileRow = [...squares(4), uv, square, clouds, ...squares(2), wide];
const fourTileRow = [...squares(2), uv, ...squares(3), clouds, ...squares(2), wide];

interface MetricCardsSkeletonProps {
	column?: boolean;
}

export const MetricCardsSkeleton = ({ column = false }: MetricCardsSkeletonProps) => {
	const sixTiles = useSixTiles();

	return (
		<View className="-m-2 flex-row flex-wrap">
			{(column ? columnTiles : sixTiles ? sixTileRow : fourTileRow).map((tile, index) => (
				<View
					key={index}
					className={clsx(
						metricCellClassName(column ? 'column' : 'row', tile),
						'wide' in tile && !('squareOnPhones' in tile) && 'aspect-[2/1]'
					)}
				>
					<Skeleton fill />
				</View>
			))}
		</View>
	);
};
