import { HStack, Image, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import { background, font, foregroundStyle, frame, padding, resizable } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

interface MediumLocalWidgetProps {
	city: string;
	region: string;
	temperature: string;
	minTemperature: string;
	maxTemperature: string;
	condition: string;
	imagePath: string;
	bgColor: string;
}

const MediumLocalWidget = (props: MediumLocalWidgetProps) => {
	'widget';

	return (
		<VStack spacing={0} modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity }), background(props.bgColor)]}>
			<HStack spacing={0} modifiers={[frame({ maxWidth: Infinity }), padding({ all: 16 })]}>
				<VStack spacing={2} modifiers={[frame({ alignment: 'leading' }), padding({ top: 8, bottom: 8 })]}>
					<HStack spacing={0} modifiers={[frame({ alignment: 'leading', maxWidth: Infinity })]}>
						<Text modifiers={[font({ size: 18, weight: 'bold' }), foregroundStyle('#FFFFFF')]}>{props.city}</Text>
					</HStack>
					<HStack spacing={0} modifiers={[frame({ alignment: 'leading', maxWidth: Infinity })]}>
						<Text modifiers={[font({ size: 14, weight: 'bold' }), foregroundStyle('#FFFFFFCC')]}>{props.region}</Text>
					</HStack>
					<HStack spacing={0} modifiers={[frame({ alignment: 'leading', maxWidth: Infinity })]}>
						<Text modifiers={[font({ size: 18, weight: 'bold' }), foregroundStyle('#FFFFFF')]}>
							{props.temperature}
						</Text>
					</HStack>
					<HStack spacing={4} modifiers={[frame({ alignment: 'leading', maxWidth: Infinity })]}>
						<HStack spacing={0}>
							<Image systemName="arrow.down" size={14} color="white" />
							<Text modifiers={[font({ size: 16, weight: 'semibold' }), foregroundStyle('#FFFFFF')]}>
								{props.minTemperature}
							</Text>
						</HStack>
						<HStack spacing={0}>
							<Image systemName="arrow.up" size={14} color="white" />
							<Text modifiers={[font({ size: 16, weight: 'semibold' }), foregroundStyle('#FFFFFF')]}>
								{props.maxTemperature}
							</Text>
						</HStack>
					</HStack>
					<HStack spacing={0} modifiers={[frame({ alignment: 'leading', maxWidth: Infinity })]}>
						<Text modifiers={[font({ size: 16, weight: 'bold' }), foregroundStyle('#FFFFFF')]}>{props.condition}</Text>
					</HStack>
				</VStack>
				<Spacer />
				<Image uiImage={props.imagePath} modifiers={[resizable(), frame({ width: 85, height: 85 })]} />
			</HStack>
		</VStack>
	);
};

export default createWidget('MediumLocal', MediumLocalWidget);
