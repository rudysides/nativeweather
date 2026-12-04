import { View } from 'react-native';
import { GradientScale } from './GradientScale';
import type { GradientScaleType } from './GradientScale';

interface ScaleBarProps {
	type: GradientScaleType;
	label: string;
	position: number | null;
}

export const ScaleBar = ({ type, label, position }: ScaleBarProps) => {
	const clampedPosition = Math.min(Math.max(position ?? 0, 0), 1);
	const markerStyle = { left: `${clampedPosition * 100}%` };

	return (
		<View className="h-1 w-full justify-center">
			<GradientScale type={type} label={label} />
			{position !== null && (
				<View
					className="absolute h-4 w-1 -translate-x-1/2 rounded-full border border-card-background bg-label"
					style={markerStyle}
				/>
			)}
		</View>
	);
};
