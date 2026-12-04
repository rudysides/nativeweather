import type { ReactNode } from 'react';
import { View } from 'react-native';
import { ContentRow } from '../common/ContentRow';
import { Text } from '../common/Text';
import { ValuesList } from '../common/ValuesList';
import type { ValueItem } from '../common/ValuesList';

interface TextSection {
	title: string;
	text: string;
}

interface ValuesSection {
	title: string;
	values: ValueItem[];
	showIndex?: boolean;
	valueClassName?: string;
}

interface ContentSection {
	title: string;
	content: ReactNode;
}

export type MetricSection = TextSection | ValuesSection | ContentSection;

interface SectionBodyProps {
	section: MetricSection;
}

const SectionBody = ({ section }: SectionBodyProps) => {
	if ('text' in section) return <Text type="body">{section.text}</Text>;
	if ('content' in section) return section.content;

	return <ValuesList values={section.values} showIndex={section.showIndex} valueClassName={section.valueClassName} />;
};

interface MetricModalProps {
	chart?: ReactNode;
	sections: (MetricSection | false)[];
}

export const MetricModal = ({ chart, sections }: MetricModalProps) => {
	const visibleSections = sections.filter((section) => section !== false);

	return (
		<View className="gap-4">
			{chart}
			{visibleSections.map((section) => (
				<ContentRow key={section.title} title={section.title}>
					<SectionBody section={section} />
				</ContentRow>
			))}
		</View>
	);
};
