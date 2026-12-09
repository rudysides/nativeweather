import type { ForecastHour } from '@/core';
import { getNext24Hours, getRangeIndex, metricBounds } from '@/core';
import type { NormalizedData } from '@nativeweather/types';
import { useState } from 'react';
import { Text } from '../../common/Text';
import { RainIcon, SnowIcon } from '../../icons/main/MetricIcons';
import { WeatherChart, type ChartToggle } from '../../weather/WeatherChart';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition, MetricModalProps } from '../types';
import { useMetricContext } from '../useMetricContext';

type Day = NormalizedData['forecast']['forecastday'][number]['day'];

const chanceRanges = ['0 - 10%', '10 - 30%', '30 - 50%', '50 - 70%', '70 - 90%', '90 - 100%'];

type PrecipitationKind = 'rain' | 'snow';

const kinds = {
	rain: {
		Icon: RainIcon,
		color: 'chart-blue',
		valueClassName: 'text-chart-blue!',
		amountKey: 'rainfall',
		metricUnit: 'mm',
		inchesPerUnit: 0.0393701,
		amountRanges: {
			metric: ['< 2mm', '2 - 10mm', '10 - 30mm', '30 - 50mm', '> 50mm'],
			imperial: ['< 0.08in', '0.08 - 0.40in', '0.40 - 1.20in', '1.20 - 2.00in', '> 2.00in'],
		},
		hourChance: (hour: ForecastHour) => hour.chanceOfRain,
		hourAmount: (hour: ForecastHour) => hour.precipMm,
		dayChance: (day: Day) => day.dailyRainChance,
		dayAmount: (day: Day) => day.totalPrecipMm,
		currentAmount: (weather: NormalizedData) => weather.current.precipMm,
	},
	snow: {
		Icon: SnowIcon,
		color: 'metric-snow',
		valueClassName: 'text-metric-snow',
		amountKey: 'snowfall',
		metricUnit: 'cm',
		inchesPerUnit: 0.393701,
		amountRanges: {
			metric: ['< 2cm', '2 - 10cm', '10 - 30cm', '30 - 50cm', '> 50cm'],
			imperial: ['< 0.8in', '0.8 - 4.0in', '4.0 - 12.0in', '12.0 - 20.0in', '> 20.0in'],
		},
		hourChance: (hour: ForecastHour) => hour.chanceOfSnow,
		hourAmount: (hour: ForecastHour) => hour.snowCm,
		dayChance: (day: Day) => day.dailySnowChance,
		dayAmount: (day: Day) => day.totalSnowCm,
		currentAmount: (weather: NormalizedData) => getNext24Hours(weather)[0]?.snowCm ?? 0,
	},
};

const getChance = (kind: PrecipitationKind, weather: NormalizedData, dayIndex: number | null) => {
	const day = dayIndex === null ? null : weather.forecast.forecastday[dayIndex]?.day;
	const hour = getNext24Hours(weather)[0];

	if (day) return kinds[kind].dayChance(day);
	if (hour) return kinds[kind].hourChance(hour);

	return 0;
};

export const getPrecipitationMetric = (weather: NormalizedData, dayIndex: number | null) => {
	const snowChance = getChance('snow', weather, dayIndex);
	const rainChance = getChance('rain', weather, dayIndex);

	return snowChance > rainChance ? 'snow' : 'rain';
};

const chanceKey = (kind: PrecipitationKind, level: number) =>
	kind === 'snow' && level === 2 ? 'precipitation.snow.chance.2' : `precipitation.chance.${level}`;

const createPrecipitation = (kind: PrecipitationKind): MetricDefinition => {
	const config = kinds[kind];
	const amountSection = `${kind}.${config.amountKey}`;

	const formatAmount = (metricAmount: number, isMetric: boolean) =>
		isMetric
			? `${metricAmount.toFixed(1)}${config.metricUnit}`
			: `${(metricAmount * config.inchesPerUnit).toFixed(2)}in`;

	const PrecipitationModal = ({ dayIndex, onSelectDay }: MetricModalProps) => {
		const context = useMetricContext();
		const [showAmount, setShowAmount] = useState(false);

		if (!context) return null;

		const { weather, t, isMetric } = context;
		const unit = isMetric ? config.metricUnit : 'in';
		const day = weather.forecast.forecastday[dayIndex]?.day;
		const toUnit = (metricAmount: number) => (isMetric ? metricAmount : metricAmount * config.inchesPerUnit);

		const getValue = (hour: ForecastHour) =>
			showAmount ? toUnit(config.hourAmount(hour)) : Math.round(config.hourChance(hour) / 5) * 5;

		const getDailyValue = () => {
			if (!day) return '--';
			if (showAmount) return formatAmount(config.dayAmount(day), isMetric);

			return `${Math.round(config.dayChance(day))}%`;
		};

		const seriesLabel = t(showAmount ? `${amountSection}.title` : `${kind}.title`);
		const scale = showAmount ? { step: isMetric ? 1 : 0.1 } : { max: 100 };
		const formatValue = showAmount ? (value: number) => value.toFixed(isMetric ? 1 : 2) : undefined;
		const valueSuffix = showAmount ? unit : '%';
		const toggle: ChartToggle = {
			options: ['%', unit],
			selected: showAmount ? unit : '%',
			onChange: (option: string) => setShowAmount(option === unit),
			dailySummary: {
				label: t(showAmount ? 'chart.dailyTotal' : 'chart.dailyChance'),
				value: getDailyValue(),
			},
		};
		const chanceValues = chanceRanges.map((value, level) => ({
			name: t(chanceKey(kind, level)),
			value,
			description: t(`${kind}.chance.text.${level}`),
		}));
		const amountRanges = isMetric ? config.amountRanges.metric : config.amountRanges.imperial;
		const amountValues = amountRanges.map((value, level) => ({
			name: t(`precipitation.${config.amountKey}.${level}`),
			value,
		}));
		const sections = [
			{ title: t(`${kind}.chance.title`), text: t(`${kind}.chance.description`) },
			{ title: t(`${kind}.chance.values`), valueClassName: config.valueClassName, values: chanceValues },
			{ title: t(`${amountSection}.title`), text: t(`${amountSection}.description`) },
			{ title: t(`${amountSection}.values`), valueClassName: config.valueClassName, values: amountValues },
		];
		const chart = (
			<WeatherChart
				dayIndex={dayIndex}
				onSelectDay={onSelectDay}
				getValue={getValue}
				seriesLabel={seriesLabel}
				color={config.color}
				scale={scale}
				formatValue={formatValue}
				valueSuffix={valueSuffix}
				toggle={toggle}
			/>
		);

		return <MetricModal chart={chart} sections={sections} />;
	};

	return {
		Icon: config.Icon,
		titleKey: `${kind}.title`,
		usesDate: true,
		card: ({ weather, t, isMetric }, dayIndex) => {
			const day = dayIndex === null ? null : weather.forecast.forecastday[dayIndex]?.day;
			const chance = Math.round(getChance(kind, weather, dayIndex));
			const metricAmount = day ? config.dayAmount(day) : config.currentAmount(weather);
			const amount = formatAmount(metricAmount, isMetric);
			const level = getRangeIndex(chance, metricBounds.precipitationChance);

			return {
				value: `${chance}%`,
				description: t(chanceKey(kind, level)),
				descriptionClassName: config.valueClassName,
				extra: parseFloat(amount) > 0 && (
					<Text type="body" numberOfLines={1}>
						{t(amountSection)} {amount}
					</Text>
				),
			};
		},
		Modal: PrecipitationModal,
	};
};

export const rain = createPrecipitation('rain');
export const snow = createPrecipitation('snow');
