import { getAlertSeverityLevel } from '@/core';
import Svg, { Circle, Path } from 'react-native-svg';
import { useCssColor } from '../../../utils/useCssColors';

interface AlertCircleIconProps {
	size?: number;
	severity?: string;
}

export const AlertCircleIcon = ({ size = 24, severity = 'Unknown' }: AlertCircleIconProps) => {
	const fill = useCssColor(`--color-${getAlertSeverityLevel(severity)}`);

	return (
		<Svg width={size} height={size} viewBox="0 0 24 24">
			<Circle cx={12} cy={12} r={10} fill={fill} stroke="#000" strokeWidth={2} />
			<Path d="M12 7v5.5" stroke="#1C1C1E" strokeWidth={2.4} strokeLinecap="round" />
			<Path d="M12 16.5h.01" stroke="#1C1C1E" strokeWidth={2.8} strokeLinecap="round" />
		</Svg>
	);
};
