/** Calendar day as `YYYY-MM-DD`. Compares correctly as a string. */
export type IsoDate = string;

// Fixed names instead of Intl, so that server and browser always render the same text.
const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const MONTHS = [
	'Jan.',
	'Feb.',
	'März',
	'Apr.',
	'Mai',
	'Juni',
	'Juli',
	'Aug.',
	'Sept.',
	'Okt.',
	'Nov.',
	'Dez.'
];

const zurichDay = new Intl.DateTimeFormat('en-CA', {
	timeZone: 'Europe/Zurich',
	year: 'numeric',
	month: '2-digit',
	day: '2-digit'
});

/** Calendar days are handled in UTC, where every day has 24 hours. */
function toUtc(date: IsoDate): Date {
	return new Date(`${date}T00:00:00Z`);
}

/** Current calendar day in Zurich. The server itself runs in UTC. */
export function todayInZurich(now: Date = new Date()): IsoDate {
	const parts = Object.fromEntries(
		zurichDay.formatToParts(now).map(({ type, value }) => [type, value])
	);
	return `${parts.year}-${parts.month}-${parts.day}`;
}

/** Checks format and existence, e.g. `2026-02-30` is not a valid day. */
export function isValidDate(value: string): boolean {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const date = toUtc(value);
	return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function addDays(date: IsoDate, days: number): IsoDate {
	const result = toUtc(date);
	result.setUTCDate(result.getUTCDate() + days);
	return result.toISOString().slice(0, 10);
}

/** E.g. `Mi, 23. Dez.`, with the year only if it is not the current one. */
export function formatEntryDate(date: IsoDate, today: IsoDate): string {
	const utc = toUtc(date);
	const text = `${WEEKDAYS[utc.getUTCDay()]}, ${utc.getUTCDate()}. ${MONTHS[utc.getUTCMonth()]}`;
	return date.slice(0, 4) === today.slice(0, 4) ? text : `${text} ${utc.getUTCFullYear()}`;
}
