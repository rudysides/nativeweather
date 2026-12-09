import { getRangeIndex, metricBounds } from '@/core';
import { Text } from '../../common/Text';
import { PressureIcon } from '../../icons/main/PressureIcon';
import { WeatherChart } from '../../weather/WeatherChart';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition, MetricModalProps } from '../types';
import { useMetricContext } from '../useMetricContext';

const barometricScale = [
	{ metric: '< 980hPa', imperial: '< 28.94inHg', color: '#E53935' },
	{ metric: '980 - 995hPa', imperial: '28.94 - 29.38inHg', color: '#FB8C00' },
	{ metric: '996 - 1005hPa', imperial: '29.41 - 29.68inHg', color: '#FDD835' },
	{ metric: '1006 - 1012hPa', imperial: '29.71 - 29.88inHg', color: '#43A047' },
	{ metric: '1013 - 1020hPa', imperial: '29.91 - 30.12inHg', color: '#1E88E5' },
	{ metric: '1021 - 1025hPa', imperial: '30.15 - 30.27inHg', color: '#3949AB' },
	{ metric: '1026 - 1035hPa', imperial: '30.30 - 30.56inHg', color: '#6A1B9A' },
	{ metric: '1036 - 1045hPa', imperial: '30.59 - 30.86inHg', color: '#8E24AA' },
	{ metric: '> 1045hPa', imperial: '> 30.86inHg', color: '#5D4037' },
];

const PressureModal = ({ dayIndex, onSelectDay }: MetricModalProps) => {
	const context = useMetricContext();

	if (!context) return null;

	const { t, isMetric } = context;
	const scale = { step: isMetric ? 5 : 0.1 };
	const valueSuffix = isMetric ? 'hPa' : 'inHg';
	const values = barometricScale.map(({ metric, imperial, color }, level) => ({
		name: t(`description.pressure.${level}`),
		value: isMetric ? metric : imperial,
		description: t(`pressure.text.${level}`),
		color,
	}));
	const sections = [
		{ title: t('pressure.barometricscale.title'), text: t('pressure.barometricscale.text') },
		{ title: t('pressure.barometricscale.values'), showIndex: true, values },
	];

	const formatValue = (value: number) => (isMetric ? `${Math.round(value)}` : value.toFixed(1));

	const chart = (
		<WeatherChart
			dayIndex={dayIndex}
			onSelectDay={onSelectDay}
			getValue={(hour) => (isMetric ? hour.pressureMb : hour.pressureInHg)}
			seriesLabel={t('pressure.title')}
			color="metric-pressure"
			scale={scale}
			formatValue={formatValue}
			valueSuffix={valueSuffix}
		/>
	);

	return <MetricModal chart={chart} sections={sections} />;
};

const PressureLevelIcon = () => {
	const context = useMetricContext();
	const level = context && getRangeIndex(Math.round(context.weather.current.pressureMb), metricBounds.pressureMb);

	return <PressureIcon color={level === null ? undefined : barometricScale[level]?.color} />;
};

export const pressure: MetricDefinition = {
	Icon: PressureLevelIcon,
	titleKey: 'pressure.title',
	usesDate: true,
	card: ({ weather: { current }, t, isMetric }) => {
		const level = getRangeIndex(Math.round(current.pressureMb), metricBounds.pressureMb);
		const value = isMetric ? `${Math.round(current.pressureMb)}hPa` : `${current.pressureInHg.toFixed(2)}inHg`;

		return {
			value,
			description: t(`description.pressure.${level}`),
			descriptionColor: barometricScale[level]?.color,
			extra: (
				<Text type="body" numberOfLines={1}>
					{t('pressure.sealevel')}
				</Text>
			),
		};
	},
	Modal: PressureModal,
};
