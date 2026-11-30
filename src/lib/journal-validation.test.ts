import { describe, expect, it } from 'vitest';
import { validateJournalEntry, type JournalFormErrors } from '#lib/journal-validation.ts';

const today = '2026-11-30';
const valid = { date: today, durationMinutes: '20', note: 'G → C klappt besser' };

function errorsFor(changes: Record<string, unknown>): JournalFormErrors {
	const result = validateJournalEntry({ ...valid, ...changes }, today);
	return result.ok ? {} : result.errors;
}

function entryFor(changes: Record<string, unknown>) {
	const result = validateJournalEntry({ ...valid, ...changes }, today);
	if (!result.ok) throw new Error(`unexpected errors: ${JSON.stringify(result.errors)}`);
	return result.entry;
}

describe('validateJournalEntry', () => {
	it('returns the entry with the duration as a number', () => {
		expect(validateJournalEntry(valid, today)).toEqual({
			ok: true,
			entry: { date: today, durationMinutes: 20, note: 'G → C klappt besser' }
		});
	});

	it('reports all errors at once and keeps the entered values', () => {
		const values = { date: '', durationMinutes: 'abc', note: `  ${'x'.repeat(501)}` };
		expect(validateJournalEntry(values, today)).toEqual({
			ok: false,
			errors: {
				date: 'Bitte wähle ein Datum.',
				durationMinutes: 'Die Dauer muss eine ganze Zahl sein.',
				note: 'Die Notiz darf höchstens 500 Zeichen lang sein.'
			},
			values
		});
	});

	it('handles missing fields and values that are not text', () => {
		const expected = {
			ok: false,
			errors: {
				date: 'Bitte wähle ein Datum.',
				durationMinutes: 'Bitte gib die Dauer in Minuten ein.'
			},
			values: { date: '', durationMinutes: '', note: '' }
		};
		expect(validateJournalEntry({}, today)).toEqual(expected);
		expect(
			validateJournalEntry({ date: null, durationMinutes: 20, note: new Blob(['x']) }, today)
		).toEqual(expected);
	});
});

describe('date', () => {
	it.each(['', '   '])('is required (%j)', (date) => {
		expect(errorsFor({ date })).toEqual({ date: 'Bitte wähle ein Datum.' });
	});

	it.each(['2026-02-29', '2026-02-30', '2026-13-01', '30.11.2026', 'heute'])(
		'must exist (%j)',
		(date) => {
			expect(errorsFor({ date })).toEqual({ date: 'Dieses Datum gibt es nicht.' });
		}
	);

	it.each(['2026-12-01', '2027-01-01'])('must not be in the future (%s)', (date) => {
		expect(errorsFor({ date })).toEqual({ date: 'Das Datum darf nicht in der Zukunft liegen.' });
	});

	it.each(['1999-12-31', '0026-11-30', '0000-01-01'])('must not be before 2000 (%s)', (date) => {
		expect(errorsFor({ date })).toEqual({ date: 'Bitte prüfe das Jahr.' });
	});

	it.each(['2026-11-30', '2026-11-29', '2025-12-31', '2024-02-29', '2000-01-01'])(
		'can be %s',
		(date) => {
			expect(entryFor({ date }).date).toBe(date);
		}
	);

	it('is trimmed', () => {
		expect(entryFor({ date: ' 2026-11-30 ' }).date).toBe('2026-11-30');
	});

	it('is compared with the given day, not with the system clock', () => {
		expect(validateJournalEntry({ ...valid, date: '2999-01-01' }, '2999-01-01').ok).toBe(true);
	});
});

describe('duration', () => {
	it.each(['', '   '])('is required (%j)', (durationMinutes) => {
		expect(errorsFor({ durationMinutes })).toEqual({
			durationMinutes: 'Bitte gib die Dauer in Minuten ein.'
		});
	});

	it.each([
		'1.5',
		'1,5',
		'-1.5',
		'20.0',
		'1e2',
		'0x10',
		'+5',
		'-',
		'--3',
		'3-',
		'1 0',
		'20 min',
		'abc',
		'Infinity'
	])('must be a whole number (%j)', (durationMinutes) => {
		expect(errorsFor({ durationMinutes })).toEqual({
			durationMinutes: 'Die Dauer muss eine ganze Zahl sein.'
		});
	});

	it.each(['0', '00', '-0', '-3', '-300', '301', '1000', '9'.repeat(400)])(
		'must be between 1 and 300 (%s)',
		(durationMinutes) => {
			expect(errorsFor({ durationMinutes })).toEqual({
				durationMinutes: 'Die Dauer muss zwischen 1 und 300 Minuten liegen.'
			});
		}
	);

	it.each([
		['1', 1],
		['300', 300],
		[' 20 ', 20],
		['007', 7]
	])('can be %j', (durationMinutes, expected) => {
		expect(entryFor({ durationMinutes }).durationMinutes).toBe(expected);
	});
});

describe('note', () => {
	it.each(['', '   ', '\r\n \r\n'])('is optional (%j)', (note) => {
		expect(entryFor({ note }).note).toBe('');
	});

	it('is trimmed but keeps inner line breaks', () => {
		expect(entryFor({ note: '  eins\r\nzwei\n ' }).note).toBe('eins\nzwei');
	});

	it('can have 500 but not 501 characters', () => {
		expect(entryFor({ note: 'x'.repeat(500) }).note).toHaveLength(500);
		expect(errorsFor({ note: 'x'.repeat(501) })).toEqual({
			note: 'Die Notiz darf höchstens 500 Zeichen lang sein.'
		});
	});

	it('is measured without outer whitespace', () => {
		expect(entryFor({ note: `  ${'x'.repeat(500)}\r\n` }).note).toHaveLength(500);
	});

	it('counts a CRLF line break as one character', () => {
		const note = `${'x'.repeat(249)}\r\n${'x'.repeat(250)}`;
		expect(entryFor({ note }).note).toHaveLength(500);
		expect(errorsFor({ note: `${note}x` })).toHaveProperty('note');
	});
});
