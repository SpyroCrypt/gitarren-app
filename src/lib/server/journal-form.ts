import { fail } from '@sveltejs/kit';
import { todayInZurich } from '#lib/dates.ts';
import {
	validateJournalEntry,
	type JournalEntryInput,
	type JournalFormErrors,
	type JournalFormValues
} from '#lib/journal-validation.ts';
import { DatabaseError } from '#lib/server/db.ts';

/** Data returned to the form if the entry was not saved. */
export interface JournalFormFailure {
	message: string;
	values: JournalFormValues;
	errors: JournalFormErrors;
}

/**
 * Validates the submitted journal form and passes the entry to `save`.
 * Returns a failure including the entered values if the entry could not be saved.
 */
export async function saveJournalForm(
	request: Request,
	save: (entry: JournalEntryInput) => Promise<void>
) {
	const { date, durationMinutes, note } = Object.fromEntries(await request.formData());
	const result = validateJournalEntry({ date, durationMinutes, note }, todayInZurich());

	if (!result.ok) {
		const { values, errors } = result;
		return fail<JournalFormFailure>(400, {
			message: 'Bitte prüfe deine Eingaben.',
			values,
			errors
		});
	}

	try {
		await save(result.entry);
	} catch (error) {
		if (!(error instanceof DatabaseError)) throw error;
		console.error(error.message);
		const { entry } = result;
		return fail<JournalFormFailure>(503, {
			message:
				'Dein Eintrag konnte nicht gespeichert werden. Bitte versuche es später nochmals.',
			values: { ...entry, durationMinutes: String(entry.durationMinutes) },
			errors: {}
		});
	}
}
