import { describe, expect, it } from 'vitest';
import { addDays, formatEntryDate, isValidDate, todayInZurich } from '#lib/dates.ts';

describe('todayInZurich', () => {
	it.each([
		// winter time: UTC+1
		['2026-12-23T22:59:59Z', '2026-12-23'],
		['2026-12-23T23:00:00Z', '2026-12-24'],
		['2026-12-23T23:30:00Z', '2026-12-24'],
		// summer time: UTC+2
		['2026-07-01T21:59:59Z', '2026-07-01'],
		['2026-07-01T22:00:00Z', '2026-07-02'],
		['2026-07-01T22:30:00Z', '2026-07-02'],
		// start of summer time: 2026-03-29
		['2026-03-28T22:59:59Z', '2026-03-28'],
		['2026-03-28T23:00:00Z', '2026-03-29'],
		['2026-03-29T21:59:59Z', '2026-03-29'],
		['2026-03-29T22:00:00Z', '2026-03-30'],
		// end of summer time: 2026-10-25
		['2026-10-24T22:00:00Z', '2026-10-25'],
		['2026-10-25T22:59:59Z', '2026-10-25'],
		['2026-10-25T23:00:00Z', '2026-10-26'],
		// month and year change
		['2026-11-30T23:00:00Z', '2026-12-01'],
		['2026-12-31T22:59:59Z', '2026-12-31'],
		['2026-12-31T23:00:00Z', '2027-01-01']
	])('%s is %s', (moment, expected) => {
		expect(todayInZurich(new Date(moment))).toBe(expected);
	});

	it('uses the current time by default', () => {
		expect(isValidDate(todayInZurich())).toBe(true);
	});
});

describe('isValidDate', () => {
	it.each(['2026-11-30', '2026-01-01', '2026-12-31', '2028-02-29', '2000-02-29'])(
		'accepts %s',
		(value) => {
			expect(isValidDate(value)).toBe(true);
		}
	);

	it.each([
		'',
		'2026-02-29',
		'2026-02-30',
		'1900-02-29',
		'2026-04-31',
		'2026-13-01',
		'2026-00-10',
		'2026-01-00',
		'2026-01-32',
		'30.11.2026',
		'2026-1-5',
		'26-11-30',
		'2026-11-30T00:00',
		' 2026-11-30',
		'2026-11-30\n',
		'morgen'
	])('rejects %j', (value) => {
		expect(isValidDate(value)).toBe(false);
	});
});

describe('addDays', () => {
	it.each([
		['2026-11-29', 1, '2026-11-30'],
		['2026-11-30', 0, '2026-11-30'],
		['2026-11-30', 1, '2026-12-01'],
		['2026-12-01', -1, '2026-11-30'],
		['2026-12-31', 1, '2027-01-01'],
		['2027-01-01', -1, '2026-12-31'],
		['2026-02-28', 1, '2026-03-01'],
		['2028-02-28', 1, '2028-02-29'],
		['2028-03-01', -1, '2028-02-29'],
		// days with 23 and 25 hours in Zurich
		['2026-03-28', 1, '2026-03-29'],
		['2026-03-29', 1, '2026-03-30'],
		['2026-10-25', 1, '2026-10-26'],
		['2026-10-26', -1, '2026-10-25']
	])('%s plus %i day(s) is %s', (date, days, expected) => {
		expect(addDays(date, days)).toBe(expected);
	});
});

describe('formatEntryDate', () => {
	it.each([
		['2026-12-21', 'Mo, 21. Dez.'],
		['2026-12-22', 'Di, 22. Dez.'],
		['2026-12-23', 'Mi, 23. Dez.'],
		['2026-12-24', 'Do, 24. Dez.'],
		['2026-12-25', 'Fr, 25. Dez.'],
		['2026-12-26', 'Sa, 26. Dez.'],
		['2026-12-27', 'So, 27. Dez.'],
		['2026-03-01', 'So, 1. März'],
		['2026-01-01', 'Do, 1. Jan.']
	])('shows %s as %s', (date, expected) => {
		expect(formatEntryDate(date, '2026-12-31')).toBe(expected);
	});

	it('names all months', () => {
		const months = Array.from({ length: 12 }, (_, index) => {
			const month = String(index + 1).padStart(2, '0');
			return formatEntryDate(`2026-${month}-15`, '2026-12-31').split(' ').at(-1);
		});
		expect(months.join(' ')).toBe('Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.');
	});

	it('adds the year if it is not the current one', () => {
		expect(formatEntryDate('2026-12-31', '2027-01-01')).toBe('Do, 31. Dez. 2026');
		expect(formatEntryDate('2027-01-01', '2027-01-01')).toBe('Fr, 1. Jan.');
	});
});
