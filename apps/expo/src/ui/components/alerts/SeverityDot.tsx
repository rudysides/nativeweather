import { getAlertSeverityLevel } from '@/core';
import { View } from 'react-native';
import { clsx } from 'clsx';
import { levelBgClass } from '../../utils/mappings/levelClasses';

interface SeverityDotProps {
	severity?: string;
}

export const SeverityDot = ({ severity = 'Unknown' }: SeverityDotProps) => {
	const dotClassName = clsx('h-2.5 w-2.5 rounded-full', levelBgClass[getAlertSeverityLevel(severity)]);

	return (
		<View className="h-6 w-6 items-center justify-center">
			<View className={dotClassName} />
		</View>
	);
};
