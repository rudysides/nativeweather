import type { NormalizedData } from '@nativeweather/types';
import type { ComponentType, ReactNode } from 'react';

export interface MetricContext {
	weather: NormalizedData;
	t: (key: string, params?: Record<string, string | number>) => string;
	isMetric: boolean;
	currentTemp: string;
	language: string;
}

export interface MetricCardContent {
	value: string;
	description?: ReactNode;
	descriptionClassName?: string;
	descriptionColor?: string;
	extra?: ReactNode;
	aside?: ReactNode;
	squareContent?: ReactNode;
}

export interface MetricModalProps {
	dayIndex: number;
	onSelectDay: (dayIndex: number) => void;
}

export interface MetricDefinition {
	Icon: ComponentType;
	titleKey: string;
	usesDate?: boolean;
	wide?: boolean;
	squareOnPhones?: boolean;
	hiddenOnPhones?: boolean;
	card: (context: MetricContext, dayIndex: number | null) => MetricCardContent;
	Modal: ComponentType<MetricModalProps>;
}
