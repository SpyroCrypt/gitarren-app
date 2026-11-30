<script lang="ts">
	import EmptyState from '#lib/components/EmptyState.svelte';
	import JournalEntryCard from '#lib/components/JournalEntryCard.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import StatusMessage from '#lib/components/StatusMessage.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PageHeader title="Tagebuch" />

{#if data.flash}
	<StatusMessage type="success" text={data.flash} />
{/if}

{#if data.entries.length === 0}
	<EmptyState
		text="Du hast noch keine Einträge. Halte fest, was du geübt hast."
		actionHref="/tagebuch/neu"
		actionLabel="Ersten Eintrag erfassen"
	/>
{:else}
	<a class="button" href="/tagebuch/neu">+ Neuer Eintrag</a>

	<ul>
		{#each data.entries as entry (entry.id)}
			<li><JournalEntryCard {entry} today={data.today} /></li>
		{/each}
	</ul>
{/if}

<style>
	ul {
		display: grid;
		gap: 0.75rem;
		margin: 1rem 0 0;
		padding: 0;
		list-style: none;
	}
</style>
