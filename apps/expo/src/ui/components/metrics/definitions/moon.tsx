import { formatTime } from '@/core';
import type { NormalizedData } from '@nativeweather/types';
import { View } from 'react-native';
import { Text } from '../../common/Text';
import { MoonIcon } from '../../icons/main/MetricIcons';
import { isMoonPhase, MoonPhase, moonPhases } from '../../icons/moonphases/MoonPhase';
import { useThreeColumns } from '../../layout/useThreeColumns';
import { MetricModal } from '../MetricModal';
import type { MetricContext, MetricDefinition } from '../types';
import { useMetricContext } from '../useMetricContext';

type Astro = NormalizedData['forecast']['forecastday'][number]['astro'];

const phaseKey = (phase: string) => phase.toLowerCase().replace(/\s/g, '');

const getMoonTimes = ({ isMoonUp, moonRise, moonSet }: Astro, { t, language }: MetricContext) =>
	isMoonUp
		? `${t('moon.moonset')} ${formatTime(moonSet, language)}`
		: `${t('moon.moonrise')} ${formatTime(moonRise, language)}`;

interface MoonSummaryProps {
	astro: Astro;
	context: MetricContext;
}

const MoonCardExtra = ({ astro, context }: MoonSummaryProps) => (
	<Text type="body" numberOfLines={1}>
		{getMoonTimes(astro, context)}
	</Text>
);

const MoonNow = ({ astro, context }: MoonSummaryProps) => {
	const { t } = context;
	const { moonPhase, moonIllumination } = astro;
	const moonTimes = getMoonTimes(astro, context);

	return (
		<View className="flex-row items-center gap-4">
			{isMoonPhase(moonPhase) && <MoonPhase phase={moonPhase} />}
			<View>
				<Text type="sectiontitle">{t(`moon.phase.${phaseKey(moonPhase)}`)}</Text>
				<Text type="body">
					{t('moon.illumination')} {moonIllumination}%
				</Text>
				<Text type="body">{moonTimes}</Text>
			</View>
		</View>
	);
};

const MoonModal = () => {
	const context = useMetricContext();
	const threeColumns = useThreeColumns();

	if (!context) return null;

	const { t, weather } = context;
	const astro = weather.forecast.forecastday[0].astro;
	const phases = Object.keys(moonPhases)
		.filter(isMoonPhase)
		.map((phase) => ({
			name: t(`moon.phase.${phaseKey(phase)}`),
			description: t(`moon.text.${phaseKey(phase)}`),
			leading: <MoonPhase phase={phase} />,
		}));
	const sections = [
		threeColumns && { title: t('moon.now'), content: <MoonNow astro={astro} context={context} /> },
		{ title: t('moon.cycle'), text: t('moon.description') },
		{ title: t('moon.phase'), values: phases },
	];

	return <MetricModal sections={sections} />;
};

export const moon: MetricDefinition = {
	Icon: MoonIcon,
	titleKey: 'moon.title',
	wide: true,
	card: (context) => {
		const { t, weather } = context;
		const astro = weather.forecast.forecastday[0].astro;

		return {
			value: `${astro.moonIllumination}%`,
			description: t(`moon.phase.${phaseKey(astro.moonPhase)}`),
			descriptionClassName: 'text-metric-moon',
			aside: isMoonPhase(astro.moonPhase) && <MoonPhase phase={astro.moonPhase} size={72} />,
			squareContent: isMoonPhase(astro.moonPhase) && (
				<View className="items-center gap-2">
					<MoonPhase phase={astro.moonPhase} size={64} />
					<Text type="body" numberOfLines={1}>
						{t(`moon.phase.${phaseKey(astro.moonPhase)}`)}
					</Text>
				</View>
			),
			extra: <MoonCardExtra astro={astro} context={context} />,
		};
	},
	Modal: MoonModal,
};
