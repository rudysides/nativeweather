import { getDirection, getRangeIndex, metricBounds } from '@/core';
import { Gauge, Wind } from '@/ui/components/icons/lucide';
import type { ReactNode } from 'react';
import { Fragment } from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';
import { Separator } from '../../common/Separator';
import { Text } from '../../common/Text';
import { WindIcon } from '../../icons/main/MetricIcons';
import { WindArrowIcon } from '../../icons/ui/WindArrowIcon';
import { WindDirectionIcon } from '../../icons/ui/WindDirectionIcon';
import { WeatherChart } from '../../weather/WeatherChart';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition, MetricModalProps } from '../types';
import { useMetricContext } from '../useMetricContext';

const GaugeIcon = withUniwind(Gauge);
const GustIcon = withUniwind(Wind);

const windScale = { step: 5 };

const beaufortScale = [
	{ metric: '< 1km/h', imperial: '< 1mph', color: undefined },
	{ metric: '1 - 5km/h', imperial: '1 - 3mph', color: '#0891B2' },
	{ metric: '6 - 11km/h', imperial: '4 - 7mph', color: '#059669' },
	{ metric: '12 - 19km/h', imperial: '8 - 12mph', color: '#16A34A' },
	{ metric: '20 - 28km/h', imperial: '13 - 18mph', color: '#22C55E' },
	{ metric: '29 - 38km/h', imperial: '19 - 24mph', color: '#65A30D' },
	{ metric: '39 - 49km/h', imperial: '25 - 31mph', color: '#84CC16' },
	{ metric: '50 - 61km/h', imperial: '32 - 38mph', color: '#A3A300' },
	{ metric: '62 - 74km/h', imperial: '39 - 46mph', color: '#CA8A04' },
	{ metric: '75 - 88km/h', imperial: '47 - 54mph', color: '#EA580C' },
	{ metric: '89 - 102km/h', imperial: '55 - 63mph', color: '#DC2626' },
	{ metric: '103 - 117km/h', imperial: '64 - 72mph', color: '#B91C1C' },
	{ metric: '> 117km/h', imperial: '> 72mph', color: '#991B1B' },
];

interface CurrentWindRow {
	icon: ReactNode;
	label: string;
	value: string;
}

interface CurrentWindProps {
	rows: CurrentWindRow[];
}

const CurrentWind = ({ rows }: CurrentWindProps) => {
	return (
		<View className="gap-4">
			{rows.map(({ icon, label, value }, index) => (
				<Fragment key={label}>
					{index > 0 && <Separator />}
					<View className="flex-row items-center gap-4">
						<View className="rounded-lg bg-metric-wind p-1">{icon}</View>
						<Text type="sectiontitle" className="flex-1">
							{label}
						</Text>
						<Text type="body">{value}</Text>
					</View>
				</Fragment>
			))}
		</View>
	);
};

const WindModal = ({ dayIndex, onSelectDay }: MetricModalProps) => {
	const context = useMetricContext();

	if (!context) return null;

	const { weather, t, isMetric } = context;
	const { current } = weather;
	const unit = isMetric ? 'km/h' : 'mph';
	const windSpeed = Math.round(isMetric ? current.windKph : current.windMph);
	const gustSpeed = Math.round(isMetric ? current.gustKph : current.gustMph);
	const currentRows = [
		{
			icon: <GaugeIcon colorClassName="accent-ui-foreground" />,
			label: t('wind.current.speed'),
			value: `${windSpeed}${unit}`,
		},
		{
			icon: <GustIcon colorClassName="accent-ui-foreground" />,
			label: t('wind.current.gust'),
			value: `${gustSpeed}${unit}`,
		},
		{
			icon: <WindDirectionIcon />,
			label: t('wind.current.direction'),
			value: `${getDirection(current.windDegree, 'long', t)} / ${current.windDegree}°`,
		},
	];
	const values = beaufortScale.map(({ metric, imperial, color }, level) => ({
		name: t(`description.windspeed.${level}`),
		value: isMetric ? metric : imperial,
		color,
	}));
	const sections = [
		dayIndex === 0 && { title: t('wind.current.title'), content: <CurrentWind rows={currentRows} /> },
		{ title: t('wind.beaufortscale'), text: t('wind.description') },
		{ title: t('wind.values'), showIndex: true, values },
	];
	const chart = (
		<WeatherChart
			dayIndex={dayIndex}
			onSelectDay={onSelectDay}
			getValue={(hour) => (isMetric ? hour.windKph : hour.windMph)}
			seriesLabel={t('wind.title')}
			color="metric-wind"
			scale={windScale}
			valueSuffix={unit}
		/>
	);

	return <MetricModal chart={chart} sections={sections} />;
};

interface WindDirectionProps {
	degree: number;
	label: string | null;
}

const WindDirection = ({ degree, label }: WindDirectionProps) => {
	return (
		<View className="flex-row items-center gap-1">
			<Text type="body" className="min-w-0 shrink" numberOfLines={1}>
				{label}
			</Text>
			<WindArrowIcon degree={degree} colorClassName="accent-label" />
		</View>
	);
};

export const wind: MetricDefinition = {
	Icon: WindIcon,
	titleKey: 'wind.title',
	usesDate: true,
	card: ({ weather, t, isMetric }, dayIndex) => {
		const forecastDay = dayIndex === null ? null : weather.forecast.forecastday[dayIndex];
		const day = forecastDay?.day;
		const strongestHour = [...(forecastDay?.hour ?? [])].sort((first, second) => second.windKph - first.windKph)[0];
		const degree = strongestHour?.windDegree ?? weather.current.windDegree;
		const currentSpeed = isMetric ? weather.current.windKph : weather.current.windMph;
		const daySpeed = day && (isMetric ? day.maxWindKph : day.maxWindMph);
		const speed = Math.round(daySpeed ?? currentSpeed);
		const bounds = isMetric ? metricBounds.windKph : metricBounds.windMph;
		const level = getRangeIndex(speed, bounds);
		const unit = isMetric ? 'km/h' : 'mph';
		const direction = getDirection(degree, 'short', t);

		return {
			value: `${speed}${unit}`,
			description: t(`description.windspeed.${level}`),
			descriptionClassName: 'text-metric-wind',
			descriptionColor: beaufortScale[level]?.color,
			extra: <WindDirection degree={degree} label={direction} />,
		};
	},
	Modal: WindModal,
};
