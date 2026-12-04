import type { ChartScaleOptions, ForecastHour } from '@/core';
import { getChartScale, useWeather } from '@/core';
import { useTolgee, useTranslate } from '@tolgee/react';
import { useState } from 'react';
import { Pressable as NativePressable, useWindowDimensions, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit/v2';
import { G, Rect, Text as SvgText } from 'react-native-svg';
import { clsx } from 'clsx';
import { useCssColors } from '../../utils/useCssColors';
import { RoundView } from '../common/RoundView';
import { Text } from '../common/Text';
import { DaysToggle } from './daily/DaysToggle';

export interface ChartToggle {
	options: [string, string];
	selected: string;
	onChange: (option: string) => void;
	dailySummary: { label: string; value: string };
}

interface WeatherChartProps {
	dayIndex: number;
	onSelectDay: (dayIndex: number) => void;
	getValue: (hour: ForecastHour) => number;
	seriesLabel: string;
	color?: string;
	scale?: ChartScaleOptions;
	formatValue?: (value: number) => string;
	valueSuffix?: string;
	toggle?: ChartToggle;
}

const chartHeight = 250;

interface ToggleOptionProps {
	option: string;
	selected: boolean;
	selectedColor?: string;
	onChange: (option: string) => void;
}

const ToggleOption = ({ option, selected, selectedColor, onChange }: ToggleOptionProps) => {
	const accessibilityState = { selected };
	const optionStyle = selected ? { backgroundColor: selectedColor } : undefined;
	const labelClassName = clsx('font-semibold', selected && 'text-ui-foreground');

	return (
		<NativePressable
			onPress={() => onChange(option)}
			accessibilityRole="button"
			accessibilityState={accessibilityState}
			style={optionStyle}
			className="flex-1 items-center rounded-full py-1.5 web:hover:bg-tertiary-system-background"
		>
			<Text type="caption" className={labelClassName}>
				{option}
			</Text>
		</NativePressable>
	);
};

interface ChartToggleRowProps {
	toggle: ChartToggle;
	selectedColor?: string;
}

const ChartToggleRow = ({ toggle, selectedColor }: ChartToggleRowProps) => {
	return (
		<View className="flex-1 flex-row items-center justify-between px-4">
			<View>
				<Text type="body" className="font-semibold">
					{toggle.dailySummary.label}
				</Text>
				<Text type="body">{toggle.dailySummary.value}</Text>
			</View>
			<View className="w-24 flex-row gap-1 rounded-full border border-hairline bg-secondary-system-background p-1">
				{toggle.options.map((option) => (
					<ToggleOption
						key={option}
						option={option}
						selected={option === toggle.selected}
						selectedColor={selectedColor}
						onChange={toggle.onChange}
					/>
				))}
			</View>
		</View>
	);
};

interface ChartTooltipProps {
	x: number;
	y: number;
	width: number;
	height: number;
	label: string;
	value: string;
	surface?: string;
	grid?: string;
	text?: string;
}

const ChartTooltip = ({ x, y, width, height, label, value, surface, grid, text }: ChartTooltipProps) => {
	const centerX = x + width / 2;
	const bottom = y + height;

	return (
		<G pointerEvents="none">
			<Rect x={x} y={bottom - 48} width={width} height={48} rx={8} fill={surface} stroke={grid} />
			<SvgText x={centerX} y={bottom - 29} fill={text} fontSize={12} textAnchor="middle">
				{label}
			</SvgText>
			<SvgText x={centerX} y={bottom - 10} fill={text} fontSize={14} fontWeight="600" textAnchor="middle">
				{value}
			</SvgText>
		</G>
	);
};

const interaction = { mode: 'scrub', selectionPersistence: 'whileActive' } as const;
const tooltipOptions = { shared: true, anchor: 'pointer', placement: 'above', width: 64 } as const;

export const WeatherChart = ({
	dayIndex,
	onSelectDay,
	getValue,
	seriesLabel,
	color = 'chart-blue',
	scale,
	formatValue = (value) => `${Math.round(value)}`,
	valueSuffix = '',
	toggle,
}: WeatherChartProps) => {
	const { t } = useTranslate('weather');
	const language = useTolgee(['language']).getLanguage() ?? 'en-US';
	const weatherData = useWeather((state) => state.weatherData);
	const { width: windowWidth } = useWindowDimensions();
	const [containerWidth, setContainerWidth] = useState(0);
	const [series, surface, text, grid] = useCssColors([
		`--color-${color}`,
		'--color-card-background',
		'--color-label',
		'--color-separator',
	]);
	const seriesColors = series ? [series] : [];

	if (!weatherData) return null;

	const { tzId } = weatherData.location;
	const days = weatherData.forecast.forecastday.slice(0, 7);
	const chartData = (days[dayIndex]?.hour ?? []).map((hour) => ({ time: hour.timeEpoch, value: getValue(hour) }));
	const chartWidth = Math.max(1, (containerWidth || windowWidth - 32) - 17);
	const hourFormatter = new Intl.DateTimeFormat(language, { hour: 'numeric', hourCycle: 'h23', timeZone: tzId });
	const formatHour = (time: string | number | Date) =>
		hourFormatter.formatToParts(new Date(Number(time) * 1000)).find((part) => part.type === 'hour')?.value ?? '';
	const withSuffix = (value: number) => `${formatValue(value)}${valueSuffix}`;
	const showDaysToggle = days.filter((day) => day.hour.length).length > 1;
	const areaFill = { fromColor: series, toColor: series, fromOpacity: 1, toOpacity: 1 };
	const theme = {
		background: surface,
		plotBackground: 'transparent',
		text,
		mutedText: text,
		axis: text,
		grid,
		series: seriesColors,
		tooltip: { background: 'transparent', border: 'transparent', text, mutedText: text },
	};
	const yDomain = getChartScale(
		chartData.map((point) => point.value),
		scale
	);
	const labelMinGap = windowWidth < 768 ? 24 : chartWidth / 12;

	return (
		<View className="w-full" onLayout={(event) => setContainerWidth(event.nativeEvent.layout.width)}>
			{showDaysToggle && <DaysToggle selectedIndex={dayIndex} onSelect={onSelectDay} />}
			{chartData.length === 0 ? (
				<Text type="body">{t('chart.unavailable')}</Text>
			) : (
				<RoundView className="w-full gap-2 py-4 pl-2">
					<LineChart
						key={`${dayIndex}-${seriesLabel}`}
						data={chartData}
						xKey="time"
						yKey="value"
						series={[{ yKey: 'value', label: seriesLabel, color: series, strokeOpacity: 0 }]}
						area
						areaFill={areaFill}
						width={chartWidth}
						height={chartHeight}
						theme={theme}
						curve="monotone"
						scrollable={false}
						visiblePoints={chartData.length}
						showDots={false}
						showHorizontalGridLines
						yDomain={yDomain}
						formatXLabel={formatHour}
						formatYLabel={formatValue}
						labelStrategy="skip"
						labelMinGap={labelMinGap}
						interaction={interaction}
						crosshair
						tooltip={tooltipOptions}
						renderTooltip={({ x, y, width, height, xLabel, series: points }) => (
							<ChartTooltip
								x={x}
								y={y}
								width={width}
								height={height}
								label={xLabel}
								value={points[0]?.value == null ? '' : withSuffix(points[0].value)}
								surface={surface}
								grid={grid}
								text={text}
							/>
						)}
					/>
					{toggle && <ChartToggleRow toggle={toggle} selectedColor={series} />}
				</RoundView>
			)}
		</View>
	);
};
