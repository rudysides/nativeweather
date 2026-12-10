import { View } from 'react-native';
import { Text } from '../common/Text';

const textOutline = { textShadowColor: 'black', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 1 };

interface ConditionPillProps {
	condition: string;
}

export const ConditionPill = ({ condition }: ConditionPillProps) => (
	<View className="rounded-3xl border border-white/20 bg-white/15 px-4 py-2 web:backdrop-blur-lg">
		<Text type="title" className="text-white" style={textOutline}>
			{condition}
		</Text>
	</View>
);
