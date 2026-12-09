import { formatTemperature, getRangeIndex, metricBounds } from '@/core';
import { Text } from '../../common/Text';
import { HumidityIcon } from '../../icons/main/HumidityIcon';
import { WeatherChart } from '../../weather/WeatherChart';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition, MetricModalProps } from '../types';
import { useMetricContext } from '../useMetricContext';

const humidityRanges = ['0 - 20%', '20 - 40%', '40 - 60%', '60 - 80%', '80 - 100%'];
const humidityScale = { max: 100 };

const HumidityModal = ({ dayIndex, onSelectDay }: MetricModalProps) => {
	const context = useMetricContext();

	if (!context) return null;

	const { t } = context;
	const values = humidityRanges.map((value, level) => ({ name: t(`description.humidity.${level}`), value }));
	const sections = [
		{ title: t('humidity.relativehumidity.title'), text: t('humidity.relativehumidity.text') },
		{ title: t('humidity.relativehumidity.values'), valueClassName: 'text-metric-humidity', values },
		{ title: t('humidity.dewpoint.title'), text: t('humidity.dewpoint.text') },
	];
	const chart = (
		<WeatherChart
			dayIndex={dayIndex}
			onSelectDay={onSelectDay}
			getValue={(hour) => hour.humidity}
			seriesLabel={t('humidity.title')}
			color="metric-humidity"
			scale={humidityScale}
			valueSuffix="%"
		/>
	);

	return <MetricModal chart={chart} sections={sections} />;
};

export const humidity: MetricDefinition = {
	Icon: HumidityIcon,
	titleKey: 'humidity.title',
	usesDate: true,
	card: ({ weather: { current }, t, currentTemp }) => {
		const level = getRangeIndex(current.humidity, metricBounds.humidity);
		const dewPoint = formatTemperature({ celsius: current.dewPointC, fahrenheit: current.dewPointF, currentTemp });

		return {
			value: `${current.humidity}%`,
			description: t(`description.humidity.${level}`),
			descriptionClassName: 'text-metric-humidity',
			extra: (
				<Text type="body" numberOfLines={1}>
					{t('humidity.dewpoint.label')} {dewPoint}
				</Text>
			),
		};
	},
	Modal: HumidityModal,
};
