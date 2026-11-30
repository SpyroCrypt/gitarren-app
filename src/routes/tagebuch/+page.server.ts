import { todayInZurich } from '#lib/dates.ts';
import { orServiceUnavailable } from '#lib/server/db.ts';
import { takeFlash } from '#lib/server/flash.ts';
import { listJournalEntries } from '#lib/server/journal.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	return {
		entries: await orServiceUnavailable(listJournalEntries()),
		today: todayInZurich(),
		flash: takeFlash(cookies)
	};
};
