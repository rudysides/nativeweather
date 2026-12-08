import Svg, { Circle, Path } from 'react-native-svg';

export const AlertCircleIcon = ({ size = 24 }: { size?: number }) => {
	return (
		<Svg width={size} height={size} viewBox="0 0 24 24">
			<Circle cx={12} cy={12} r={10} fill="#F6B93B" stroke="#000" strokeWidth={2} />
			<Path d="M12 7v5.5" stroke="#1C1C1E" strokeWidth={2.4} strokeLinecap="round" />
			<Path d="M12 16.5h.01" stroke="#1C1C1E" strokeWidth={2.8} strokeLinecap="round" />
		</Svg>
	);
};
