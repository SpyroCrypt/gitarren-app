import { redirect, type Actions } from '@sveltejs/kit';
import { todayInZurich } from '#lib/dates.ts';
import { setFlash } from '#lib/server/flash.ts';
import { createJournalEntry } from '#lib/server/journal.ts';
import { saveJournalForm } from '#lib/server/journal-form.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return { today: todayInZurich() };
};

export const actions = {
	save: async ({ request, cookies }) => {
		const failure = await saveJournalForm(request, createJournalEntry);
		if (failure) return failure;

		setFlash(cookies, 'entry-created');
		redirect(303, '/tagebuch');
	}
} satisfies Actions;
