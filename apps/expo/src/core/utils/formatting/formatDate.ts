const toDate = (date: string) => new Date(`${date}T00:00:00Z`);

export const formatWeekday = (date: string, language: string, length: 'short' | 'long' = 'short') =>
	toDate(date).toLocaleDateString(language, { weekday: length, timeZone: 'UTC' });

const spaceSeparated = ['fr', 'it', 'zh'];

export const formatDayTitle = (date: string, language: string) => {
	const day = toDate(date).toLocaleDateString(language, { day: 'numeric', month: 'long', timeZone: 'UTC' });

	return `${formatWeekday(date, language, 'long')}${spaceSeparated.includes(language.slice(0, 2)) ? ' ' : ', '}${day}`;
};
