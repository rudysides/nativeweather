export interface ChartScaleOptions {
	max?: number;
	minimumMax?: number;
	step?: number;
}

interface Bounds {
	lower: number;
	upper: number;
}

const snapBounds = ({ lower, upper }: Bounds) => {
	const rawStep = (upper - lower) / 4;
	const power = 10 ** Math.floor(Math.log10(rawStep));
	const error = rawStep / power;
	const factor = error >= Math.sqrt(50) ? 10 : error >= Math.sqrt(10) ? 5 : error >= Math.sqrt(2) ? 2 : 1;
	const step = factor * power;

	return {
		lower: Number((Math.floor(lower / step) * step).toPrecision(12)),
		upper: Number((Math.ceil(upper / step) * step).toPrecision(12)),
	};
};

const getChartDomain = (min: number, max: number) => {
	if (!Number.isFinite(min) || !Number.isFinite(max) || min >= max) return { min: 0, max: 1 };

	const { lower, upper } = Array.from({ length: 10 }).reduce(snapBounds, { lower: min, upper: max });

	return {
		min: lower === 0 ? 0 : lower - Math.abs(lower) * Number.EPSILON * 4,
		max: upper + Math.abs(upper) * Number.EPSILON * 4,
	};
};

export const getChartScale = (values: number[], { max, minimumMax, step = 1 }: ChartScaleOptions = {}) => {
	if (max !== undefined) return { min: 0, max };

	const dataMin = Math.min(...values);
	const dataMax = Math.max(...values);
	const padding = (dataMax - dataMin) * 0.1 || step;
	const lower = minimumMax === undefined ? Math.max(0, Math.floor((dataMin - padding) / step) * step) : 0;
	const upper = Math.max(minimumMax ?? step, Math.ceil((dataMax + padding) / step) * step);

	return getChartDomain(lower, upper);
};
