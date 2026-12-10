import { GlassView } from 'expo-glass-effect';
import { Text } from '../common/Text';

const textOutline = { textShadowColor: 'black', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 1 };

interface ConditionPillProps {
	condition: string;
}

export const ConditionPill = ({ condition }: ConditionPillProps) => (
	<GlassView glassEffectStyle="clear" style={{ borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8 }}>
		<Text type="title" className="text-white" style={textOutline}>
			{condition}
		</Text>
	</GlassView>
);
