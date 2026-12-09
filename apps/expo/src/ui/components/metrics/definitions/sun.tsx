import { formatTime, hasSunEventPassed, useSunEventCountdown } from '@/core';
import { useTranslate } from '@tolgee/react';
import { Text } from '../../common/Text';
import { SunriseIcon } from '../../icons/main/SunriseIcon';
import { SunsetIcon } from '../../icons/main/SunsetIcon';
import { MetricModal } from '../MetricModal';
import type { MetricDefinition } from '../types';
import { useMetricContext } from '../useMetricContext';

type SunEvent = 'sunrise' | 'sunset';

interface CountdownProps {
	data: string;
	tomorrowData?: string;
	timeZone: string;
	color: string;
}

const Countdown = ({ data, tomorrowData, timeZone, color }: CountdownProps) => {
	const { t } = useTranslate('weather');
	const countdown = useSunEventCountdown({ data, tomorrowData, timeZone });

	if (!countdown) return null;

	return (
		<Text type="body" className="font-medium" style={{ color }} numberOfLines={1}>
			{t('remainingtime', countdown)}
		</Text>
	);
};

const createSunEvent = (
	event: SunEvent,
	Icon: MetricDefinition['Icon'],
	detailKey: string,
	color: string
): MetricDefinition => {
	const SunModal = () => {
		const context = useMetricContext();

		if (!context) return null;

		const { t } = context;
		const sections = [
			{ title: t('modal.description'), text: t(`${event}.text`) },
			{ title: t(`${detailKey}.title`), text: t(`${detailKey}.text`) },
		];

		return <MetricModal sections={sections} />;
	};

	return {
		Icon,
		titleKey: `${event}.title`,
		card: ({ weather: { forecast, location }, language, t }) => {
			const [today, tomorrow] = forecast.forecastday;
			const next = tomorrow && hasSunEventPassed(today.astro[event], location.tzId) ? tomorrow : today;

			return {
				value: formatTime(next.astro[event], language),
				description: (
					<Countdown
						data={today.astro[event]}
						tomorrowData={tomorrow?.astro[event]}
						timeZone={location.tzId}
						color={color}
					/>
				),
				extra: (
					<Text type="body" numberOfLines={1}>
						{t(next === today ? 'suneventday.today' : 'suneventday.tomorrow')}
					</Text>
				),
			};
		},
		Modal: SunModal,
	};
};

export const sunrise = createSunEvent('sunrise', SunriseIcon, 'sunrise.dawn', '#FFBF04');
export const sunset = createSunEvent('sunset', SunsetIcon, 'sunset.twilight', '#FF4D00');
