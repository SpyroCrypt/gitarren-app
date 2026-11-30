<script lang="ts">
	import { formatEntryDate, type IsoDate } from '#lib/dates.ts';
	import type { JournalEntry } from '#lib/journal.ts';

	interface Props {
		entry: JournalEntry;
		today: IsoDate;
	}

	let { entry, today }: Props = $props();
</script>

<article>
	<h2>
		<time datetime={entry.date}>{formatEntryDate(entry.date, today)}</time>
		· {entry.durationMinutes} min
	</h2>
	{#if entry.note}
		<p>{entry.note}</p>
	{/if}
</article>

<style>
	article {
		padding: 0.75rem 1rem;
		background: var(--color-surface);
		border-radius: var(--radius);
	}

	h2 {
		margin: 0;
		font-size: 1rem;
	}

	p {
		margin: 0.25rem 0 0;
		/* Keep the line breaks of the note and wrap long words. */
		white-space: pre-line;
		overflow-wrap: anywhere;
	}
</style>
