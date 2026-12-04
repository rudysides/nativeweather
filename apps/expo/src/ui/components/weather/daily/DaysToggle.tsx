import { formatWeekday, useWeather } from '@/core';
import { useTolgee } from '@tolgee/react';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { Pressable } from '../../common/Pressable';
import { Text } from '../../common/Text';

interface DayTabProps {
	date: string;
	index: number;
	selected: boolean;
	onSelect: (dayIndex: number) => void;
}

const DayTab = ({ date, index, selected, onSelect }: DayTabProps) => {
	const language = useTolgee(['language']).getLanguage() ?? 'en-US';
	const weekday = formatWeekday(date, language);
	const accessibilityState = { selected };
	const tabClassName = clsx(
		'min-h-10 flex-1 items-center justify-center rounded-3xl border border-hairline py-2',
		selected && 'border-primary-blue bg-primary-blue active:bg-primary-blue web:hover:bg-primary-blue!'
	);
	const labelClassName = clsx('font-semibold', selected && 'text-ui-foreground');

	return (
		<Pressable
			onPress={() => onSelect(index)}
			accessibilityRole="tab"
			accessibilityState={accessibilityState}
			className={tabClassName}
		>
			<Text type="body" className={labelClassName}>
				{weekday}
			</Text>
		</Pressable>
	);
};

interface DaysToggleProps {
	selectedIndex: number;
	onSelect: (dayIndex: number) => void;
}

export const DaysToggle = ({ selectedIndex, onSelect }: DaysToggleProps) => {
	const forecastDays = useWeather((state) => state.weatherData?.forecast.forecastday);
	const days = forecastDays?.slice(0, 7) ?? [];

	return (
		<View className="mb-4 flex-row justify-between gap-2">
			{days.map(({ date }, index) => (
				<DayTab key={date} date={date} index={index} selected={index === selectedIndex} onSelect={onSelect} />
			))}
		</View>
	);
};
