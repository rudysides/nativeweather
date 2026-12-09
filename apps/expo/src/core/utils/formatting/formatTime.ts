export const formatTime = (timeStr: string, lang = 'en-US') => {
	const timeFormat = /^\d{1,2}:\d{2}\s?(AM|PM)$/i;
	if (!timeFormat.test(timeStr)) {
		return 'No data';
	}

	const [time, modifier] = timeStr.split(' ');
	const [clockHours, minutes] = time.split(':').map(Number);
	const isPm = modifier === 'PM' && clockHours !== 12;
	const isMidnight = modifier === 'AM' && clockHours === 12;
	const hours = isPm ? clockHours + 12 : isMidnight ? 0 : clockHours;

	const date = new Date();
	date.setHours(hours, minutes, 0);

	return new Intl.DateTimeFormat(lang, {
		hour: 'numeric',
		minute: '2-digit',
		hour12: lang === 'en-US',
	}).format(date);
};

export const formatLocalTime = (timeZone: string, language: string) =>
	new Date().toLocaleTimeString(language, {
		hour: '2-digit',
		minute: '2-digit',
		hour12: language === 'en-US',
		timeZone,
	});
