import { clouds } from './definitions/clouds';
import { humidity } from './definitions/humidity';
import { moon } from './definitions/moon';
import { rain, snow } from './definitions/precipitation';
import { pressure } from './definitions/pressure';
import { range } from './definitions/range';
import { sunrise, sunset } from './definitions/sun';
import { uv } from './definitions/uv';
import { wind } from './definitions/wind';
import type { MetricDefinition } from './types';

export type MetricId =
	| 'rain'
	| 'snow'
	| 'wind'
	| 'uv'
	| 'range'
	| 'humidity'
	| 'pressure'
	| 'sunrise'
	| 'sunset'
	| 'clouds'
	| 'moon';

export const metricDefinitions: Record<MetricId, MetricDefinition> = {
	rain,
	snow,
	wind,
	uv,
	range,
	humidity,
	pressure,
	sunrise,
	sunset,
	clouds,
	moon,
};

export const isMetricId = (value: string): value is MetricId => Object.hasOwn(metricDefinitions, value);
