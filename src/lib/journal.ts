import type { JournalEntryInput } from '#lib/journal-validation.ts';

/** Stored journal entry as used in pages and components. */
export interface JournalEntry extends JournalEntryInput {
	id: string;
}
