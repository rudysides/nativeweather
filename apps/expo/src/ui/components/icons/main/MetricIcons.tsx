import type { LucideIcon, LucideProps } from '@/ui/components/icons/lucide';
import { Cloud, Droplet, Moon, Snowflake, Sun, Wind } from '@/ui/components/icons/lucide';
import { useCssColors } from '../../../utils/useCssColors';

const metricIcon = (Icon: LucideIcon, stroke: string | null, fill: string | null, props?: LucideProps) => () => {
	const [strokeColor, fillColor] = useCssColors([`--color-${stroke}`, `--color-${fill}`]);
	const color = stroke ? strokeColor : 'transparent';
	const iconFill = fill ? fillColor : 'none';

	return <Icon color={color} fill={iconFill} {...props} />;
};

export const RainIcon = metricIcon(Droplet, null, 'chart-blue', { width: 16, viewBox: '4 0 16 24' });
export const SnowIcon = metricIcon(Snowflake, 'metric-snow', 'metric-snow');
export const UVIcon = metricIcon(Sun, 'metric-uv', 'metric-uv');
export const WindIcon = metricIcon(Wind, 'metric-wind', null);
export const CloudsIcon = metricIcon(Cloud, 'label', 'ui-foreground');
export const MoonIcon = metricIcon(Moon, null, 'metric-moon');
