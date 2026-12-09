import { getNext24Hours, getRangeIndex, metricBounds } from '@/core';
import { Text } from '../../common/Text';
import { CloudsIcon } from '../../icons/main/MetricIcons';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition } from '../types';
import { useMetricContext } from '../useMetricContext';

const coverLevels = [
	{ range: '0 - 12%', className: 'opacity-100' },
	{ range: '12 - 50%', className: 'opacity-80' },
	{ range: '50 - 75%', className: 'opacity-60' },
	{ range: '75 - 100%', className: 'opacity-40' },
];

const CloudsModal = () => {
	const context = useMetricContext();

	if (!context) return null;

	const { t } = context;
	const values = coverLevels.map(({ range, className }, level) => ({
		name: t(`description.cloudcover.${level}`),
		value: range,
		className,
	}));
	const sections = [
		{ title: t('cloudcover.percentage.title'), text: t('cloudcover.percentage.text') },
		{ title: t('cloudcover.percentage.values'), valueClassName: 'text-metric-clouds', values },
	];

	return <MetricModal sections={sections} />;
};

export const clouds: MetricDefinition = {
	Icon: CloudsIcon,
	titleKey: 'cloudcover.title',
	wideOnPhones: true,
	card: ({ weather, t }) => {
		const { current } = weather;
		const level = getRangeIndex(current.cloudCover, metricBounds.cloudCover);
		const later = getNext24Hours(weather)[3];

		return {
			value: `${current.cloudCover}%`,
			description: t(`description.cloudcover.${level}`),
			descriptionClassName: 'text-metric-clouds',
			extra: later && (
				<Text type="body" numberOfLines={1}>
					{t('cloudcover.later.label')} {`${later.cloudCover}%`}
				</Text>
			),
		};
	},
	Modal: CloudsModal,
};
