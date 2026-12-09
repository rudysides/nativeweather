import { getRangeIndex, metricBounds } from '@/core';
import { View } from 'react-native';
import { UVIcon } from '../../icons/main/MetricIcons';
import { Text } from '../../common/Text';
import { ScaleBar } from '../../weather/ScaleBar';
import { WeatherChart } from '../../weather/WeatherChart';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition, MetricModalProps } from '../types';
import { useMetricContext } from '../useMetricContext';

const scaleMax = 15;
const uvScale = { minimumMax: scaleMax, step: 5 };

const uvLevels = [
	{ range: '0 - 2', className: 'text-fair!' },
	{ range: '3 - 5', className: 'text-moderate!' },
	{ range: '6 - 7', className: 'text-sensitive!' },
	{ range: '8 - 10', className: 'text-unhealthy!' },
	{ range: '11+', className: 'text-very-unhealthy!' },
];

const UVModal = ({ dayIndex, onSelectDay }: MetricModalProps) => {
	const context = useMetricContext();

	if (!context) return null;

	const { t } = context;
	const values = uvLevels.map(({ range, className }, level) => ({
		name: t(`description.uv.${level}`),
		value: range,
		description: t(`uv.text.${level}`),
		className,
	}));
	const sections = [
		{ title: t('uv.radiation.title'), text: t('uv.radiation.description') },
		{ title: t('uv.index.title'), text: t('uv.index.description') },
		{ title: t('uv.index.values'), values },
	];
	const chart = (
		<WeatherChart
			dayIndex={dayIndex}
			onSelectDay={onSelectDay}
			getValue={(hour) => Math.round(hour.uv)}
			seriesLabel={t('uv.title')}
			color="metric-uv"
			scale={uvScale}
		/>
	);

	return <MetricModal chart={chart} sections={sections} />;
};

export const uv: MetricDefinition = {
	Icon: UVIcon,
	titleKey: 'uv.title',
	usesDate: true,
	wide: true,
	squareOnPhones: true,
	card: ({ weather, t }, dayIndex) => {
		const dayUv = dayIndex === null ? weather.current.uv : (weather.forecast.forecastday[dayIndex]?.day.uv ?? 0);
		const index = Math.round(dayUv);
		const level = getRangeIndex(index, metricBounds.uv);

		return {
			value: String(index),
			description: t(`description.uv.${level}`),
			descriptionClassName: uvLevels[level]?.className,
			extra: (
				<View className="grow justify-end pt-2">
					{index > 0 && (
						<View className="grow">
							<ScaleBar type="uv" label={t('uv.title')} position={index / scaleMax} />
						</View>
					)}
					{dayIndex === null && (
						<Text type="body" className="mt-2 leading-5" numberOfLines={1}>
							{t('uv.max.label')} {Math.round(weather.forecast.forecastday[0]?.day.uv ?? 0)}
						</Text>
					)}
				</View>
			),
		};
	},
	Modal: UVModal,
};
