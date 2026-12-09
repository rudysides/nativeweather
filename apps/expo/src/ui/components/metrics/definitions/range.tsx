import { getRangeIndex, metricBounds } from '@/core';
import { Text } from '../../common/Text';
import { RangeIcon } from '../../icons/main/RangeIcon';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition } from '../types';
import { useMetricContext } from '../useMetricContext';

const rangeScale = {
	metric: ['0 - 1km', '1 - 2km', '2 - 4km', '4 - 10km', '10 - 20km', '20 - 50km', '> 50km'],
	imperial: ['0 - 1mi', '1 - 2mi', '2 - 3mi', '3 - 6mi', '6 - 12mi', '12 - 30mi', '> 30mi'],
};

const RangeModal = () => {
	const context = useMetricContext();

	if (!context) return null;

	const { t, isMetric } = context;
	const ranges = isMetric ? rangeScale.metric : rangeScale.imperial;
	const values = ranges.map((value, level) => ({ name: t(`description.range.${level}`), value }));
	const sections = [
		{ title: t('modal.description'), text: t('range.text') },
		{ title: t('range.values'), valueClassName: 'text-metric-range', values },
	];

	return <MetricModal sections={sections} />;
};

export const range: MetricDefinition = {
	Icon: RangeIcon,
	titleKey: 'range.title',
	card: ({ weather, t, isMetric }, dayIndex) => {
		const day = dayIndex === null ? null : weather.forecast.forecastday[dayIndex]?.day;
		const kilometres = day?.avgVisKm ?? weather.current.rangeKm;
		const miles = day?.avgVisMiles ?? weather.current.rangeMiles;
		const distance = Math.round(isMetric ? kilometres : miles);
		const bounds = isMetric ? metricBounds.rangeKm : metricBounds.rangeMiles;
		const level = getRangeIndex(distance, bounds);
		const unit = isMetric ? 'km' : 'mi';
		const nowEpoch = Date.now() / 1000 - 3600;
		const hours = day
			? (weather.forecast.forecastday[dayIndex ?? 0]?.hour ?? [])
			: (weather.forecast.forecastday[0]?.hour ?? []).filter((hour) => hour.timeEpoch > nowEpoch);
		const minimum = Math.round(
			Math.min(
				...(day ? [] : [isMetric ? weather.current.rangeKm : weather.current.rangeMiles]),
				...hours.map((hour) => (isMetric ? hour.rangeKm : hour.rangeMiles))
			)
		);

		return {
			value: `${distance}${unit}`,
			description: t(`description.range.${level}`),
			descriptionClassName: 'text-metric-range',
			extra: Number.isFinite(minimum) && (
				<Text type="body" numberOfLines={1}>
					{t(day ? 'range.min.day' : 'range.min.label')} {`${minimum}${unit}`}
				</Text>
			),
		};
	},
	Modal: RangeModal,
};
