import { DateTime } from 'luxon';
import { useEffect, useState } from 'react';

interface SunEventProps {
	data: string;
	tomorrowData?: string;
	timeZone: string;
}

export const hasSunEventPassed = (data: string, timeZone: string) => {
	const currentTime = DateTime.now().setZone(timeZone || 'UTC');
	const eventTime = DateTime.fromFormat(data, 'h:mm a', { zone: timeZone || 'UTC' }).set({
		year: currentTime.year,
		month: currentTime.month,
		day: currentTime.day,
	});
	return eventTime.isValid && eventTime <= currentTime;
};

export const useSunEventCountdown = ({ data, tomorrowData, timeZone }: SunEventProps) => {
	const [now, setNow] = useState(() => Date.now());

	useEffect(() => {
		const interval = setInterval(() => setNow(Date.now()), 60_000);
		return () => clearInterval(interval);
	}, []);

	const currentTime = DateTime.fromMillis(now, { zone: timeZone || 'UTC' });
	const eventTime = DateTime.fromFormat(data, 'h:mm a', { zone: timeZone || 'UTC' }).set({
		year: currentTime.year,
		month: currentTime.month,
		day: currentTime.day,
	});
	if (!currentTime.isValid || !eventTime.isValid) return null;

	const hasPassed = eventTime.toMillis() <= currentTime.toMillis();
	const nextDay = currentTime.plus({ days: 1 });
	const tomorrowEvent = DateTime.fromFormat(tomorrowData ?? data, 'h:mm a', { zone: timeZone || 'UTC' }).set({
		year: nextDay.year,
		month: nextDay.month,
		day: nextDay.day,
	});
	const nextEvent = hasPassed ? tomorrowEvent : eventTime;
	if (!nextEvent.isValid) return null;

	const minutesRemaining = Math.ceil((nextEvent.toMillis() - currentTime.toMillis()) / 60_000);
	const hours = Math.floor(minutesRemaining / 60);
	const minutes = minutesRemaining % 60;

	const time = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

	return { time };
};
