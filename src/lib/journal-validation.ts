import { isValidDate, type IsoDate } from '#lib/dates.ts';

/** Catches typos such as the year 0026. */
export const DATE_MIN: IsoDate = '2000-01-01';
export const DURATION_MIN = 1;
export const DURATION_MAX = 300;
export const NOTE_MAX_LENGTH = 500;

/** Form fields as entered, used to fill the form again after an error. */
export interface JournalFormValues {
	date: string;
	durationMinutes: string;
	note: string;
}

export type JournalFormErrors = Partial<Record<keyof JournalFormValues, string>>;

/** Validated content of a journal entry. */
export interface JournalEntryInput {
	date: IsoDate;
	durationMinutes: number;
	note: string;
}

export type JournalValidationResult =
	| { ok: true; entry: JournalEntryInput }
	| { ok: false; errors: JournalFormErrors; values: JournalFormValues };

/** Fields can be missing or be files in manipulated requests. */
function asText(value: unknown): string {
	// Browsers submit line breaks as CRLF but count them as one character.
	return typeof value === 'string' ? value.replace(/\r\n?/g, '\n') : '';
}

function validateDate(date: string, today: IsoDate): string | undefined {
	if (date === '') return 'Bitte wähle ein Datum.';
	if (!isValidDate(date)) return 'Dieses Datum gibt es nicht.';
	if (date > today) return 'Das Datum darf nicht in der Zukunft liegen.';
	if (date < DATE_MIN) return 'Bitte prüfe das Jahr.';
}

function validateDuration(duration: string): string | undefined {
	if (duration === '') return 'Bitte gib die Dauer in Minuten ein.';
	if (!/^-?\d+$/.test(duration)) return 'Die Dauer muss eine ganze Zahl sein.';
	const minutes = Number(duration);
	if (minutes < DURATION_MIN || minutes > DURATION_MAX) {
		return `Die Dauer muss zwischen ${DURATION_MIN} und ${DURATION_MAX} Minuten liegen.`;
	}
}

function validateNote(note: string): string | undefined {
	if (note.length > NOTE_MAX_LENGTH) {
		return `Die Notiz darf höchstens ${NOTE_MAX_LENGTH} Zeichen lang sein.`;
	}
}

/** Validates the journal form. `raw` is untrusted input, `today` the current day in Zurich. */
export function validateJournalEntry(
	raw: Partial<Record<keyof JournalFormValues, unknown>>,
	today: IsoDate
): JournalValidationResult {
	const values: JournalFormValues = {
		date: asText(raw.date),
		durationMinutes: asText(raw.durationMinutes),
		note: asText(raw.note)
	};

	const date = values.date.trim();
	const duration = values.durationMinutes.trim();
	const note = values.note.trim();

	const errors: JournalFormErrors = {};
	const dateError = validateDate(date, today);
	const durationError = validateDuration(duration);
	const noteError = validateNote(note);
	if (dateError) errors.date = dateError;
	if (durationError) errors.durationMinutes = durationError;
	if (noteError) errors.note = noteError;

	if (Object.keys(errors).length > 0) return { ok: false, errors, values };
	return { ok: true, entry: { date, durationMinutes: Number(duration), note } };
}
