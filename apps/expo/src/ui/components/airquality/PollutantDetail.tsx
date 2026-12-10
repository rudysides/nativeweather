import { getAirQualityScale } from '@/core';
import type { Pollutant } from '@/core';
import { useTranslate } from '@tolgee/react';
import { Linking, View } from 'react-native';
import { levelTextClass } from '../../utils/mappings/levelClasses';
import { ContentRow } from '../common/ContentRow';
import { Text } from '../common/Text';
import { ValuesList } from '../common/ValuesList';
import { pollutants } from './pollutants';

interface PollutantDetailProps {
	pollutant: Pollutant;
	openUrl?: (url: string) => void;
}

export const PollutantDetail = ({ pollutant, openUrl = (url) => void Linking.openURL(url) }: PollutantDetailProps) => {
	const { t } = useTranslate('weather');
	const { levelKey, listKey, link, units } = pollutants[pollutant];
	const { levels, bounds } = getAirQualityScale(pollutant);

	const getRangeLabel = (index: number) => {
		if (pollutant === 'usaqi') return `${bounds[index - 1] ?? 0} - ${(bounds[index] ?? 501) - 1}`;
		if (index === bounds.length) return `${bounds[index - 1]}+`;

		return `${bounds[index - 1] ?? 0} - ${bounds[index]}`;
	};

	const values = levels.map((level, index) => ({
		name: t(`${levelKey}.${index}`),
		value: getRangeLabel(index),
		description: t(`airquality.${pollutant}.text.${index}`),
		className: levelTextClass[level],
	}));

	return (
		<View className="gap-4">
			<ContentRow title={t('modal.description')}>
				<View className="gap-4">
					<Text type="body">{t(`airquality.${pollutant}.main`)}</Text>
					{link && (
						<Text type="link" onPress={() => openUrl(link)}>
							{link}
						</Text>
					)}
				</View>
			</ContentRow>
			<ContentRow title={units ? `${t(listKey)} (${units})` : t(listKey)}>
				<ValuesList values={values} />
			</ContentRow>
		</View>
	);
};
