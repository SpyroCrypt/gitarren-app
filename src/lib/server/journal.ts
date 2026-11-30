import type { OptionalId, WithId } from 'mongodb';
import type { JournalEntry } from '#lib/journal.ts';
import type { JournalEntryInput } from '#lib/journal-validation.ts';
import { withDb } from '#lib/server/db.ts';

interface JournalDocument extends JournalEntryInput {
	createdAt: Date;
	updatedAt: Date;
}

const COLLECTION = 'journalEntries';

function toEntry({ _id, date, durationMinutes, note }: WithId<JournalDocument>): JournalEntry {
	return { id: _id.toHexString(), date, durationMinutes, note };
}

/** All entries, newest first. Entries of the same day are sorted by creation time. */
export async function listJournalEntries(): Promise<JournalEntry[]> {
	const documents = await withDb((db) =>
		db
			.collection<JournalDocument>(COLLECTION)
			.find()
			.sort({ date: -1, createdAt: -1 })
			.toArray()
	);
	return documents.map(toEntry);
}

/** Stores a new entry. The input must be validated. */
export async function createJournalEntry(input: JournalEntryInput): Promise<void> {
	const { date, durationMinutes, note } = input;
	const now = new Date();
	const document: OptionalId<JournalDocument> = {
		date,
		durationMinutes,
		note,
		createdAt: now,
		updatedAt: now
	};
	await withDb((db) => db.collection(COLLECTION).insertOne(document));
}
