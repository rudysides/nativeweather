import { formatTime } from '@/core';
import type { NormalizedData } from '@nativeweather/types';
import { View } from 'react-native';
import { Text } from '../../common/Text';
import { MoonIcon } from '../../icons/main/MetricIcons';
import { isMoonPhase, MoonPhase, moonPhases } from '../../icons/moonphases/MoonPhase';
import { MetricModal } from '../MetricModal';
import type { MetricContext, MetricDefinition } from '../types';
import { useMetricContext } from '../useMetricContext';

type Astro = NormalizedData['forecast']['forecastday'][number]['astro'];

const synodicMonth = 29.530588853;
const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);

const getDaysToFullMoon = (now = Date.now()) => {
	const age = ((((now - knownNewMoon) / 86_400_000) % synodicMonth) + synodicMonth) % synodicMonth;

	return Math.round((synodicMonth / 2 - age + synodicMonth) % synodicMonth) % 30;
};

const phaseIllumination: Record<string, string> = {
	'New Moon': '0%',
	'Waxing Crescent': '1 - 49%',
	'First Quarter': '50%',
	'Waxing Gibbous': '51 - 99%',
	'Full Moon': '100%',
	'Waning Gibbous': '99 - 51%',
	'Last Quarter': '50%',
	'Waning Crescent': '49 - 1%',
};

const phaseKey = (phase: string) => phase.toLowerCase().replace(/\s/g, '');

const getMoonTimes = ({ isMoonUp, moonRise, moonSet }: Astro, { t, language }: MetricContext) =>
	isMoonUp
		? `${t('moon.moonset')} ${formatTime(moonSet, language)}`
		: `${t('moon.moonrise')} ${formatTime(moonRise, language)}`;

interface MoonSummaryProps {
	astro: Astro;
	context: MetricContext;
}

const getFullIn = ({ t }: MetricContext) => t('moon.fullin', { count: getDaysToFullMoon() });

const MoonCardExtra = ({ astro, context }: MoonSummaryProps) => (
	<View className="flex-row justify-between gap-3">
		<Text type="body" className="shrink" numberOfLines={1}>
			{getMoonTimes(astro, context)}
		</Text>
		<Text type="body" className="shrink" numberOfLines={1}>
			{getFullIn(context)}
		</Text>
	</View>
);

const MoonNow = ({ astro, context }: MoonSummaryProps) => {
	const { t } = context;
	const { moonPhase, moonIllumination } = astro;
	const moonTimes = getMoonTimes(astro, context);

	return (
		<View className="flex-row items-center gap-4">
			{isMoonPhase(moonPhase) && <MoonPhase phase={moonPhase} />}
			<View>
				<Text type="sectiontitle" className="text-metric-moon">{t(`moon.phase.${phaseKey(moonPhase)}`)}</Text>
				<Text type="body">
					{t('moon.illumination')} {moonIllumination}%
				</Text>
				<Text type="body">{moonTimes}</Text>
				<Text type="body">{getFullIn(context)}</Text>
			</View>
		</View>
	);
};

const MoonModal = () => {
	const context = useMetricContext();

	if (!context) return null;

	const { t, weather } = context;
	const astro = weather.forecast.forecastday[0].astro;
	const phases = Object.keys(moonPhases)
		.filter(isMoonPhase)
		.map((phase) => ({
			name: t(`moon.phase.${phaseKey(phase)}`),
			value: phaseIllumination[phase],
			description: t(`moon.text.${phaseKey(phase)}`),
			leading: <MoonPhase phase={phase} />,
		}));
	const sections = [
		{ title: t('moon.now'), content: <MoonNow astro={astro} context={context} /> },
		{ title: t('moon.cycle'), text: t('moon.description') },
		{ title: t('moon.phase'), valueClassName: 'text-metric-moon', values: phases },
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
			squareExtra: (
				<Text type="body" numberOfLines={1}>
					{getFullIn(context)}
				</Text>
			),
			extra: <MoonCardExtra astro={astro} context={context} />,
		};
	},
	Modal: MoonModal,
};
