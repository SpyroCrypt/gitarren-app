<script lang="ts">
	import JournalForm from '#lib/components/JournalForm.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<PageHeader title="Neuer Eintrag" backHref="/tagebuch" />

<JournalForm
	values={form?.values ?? { date: data.today, durationMinutes: '', note: '' }}
	today={data.today}
	errors={form?.errors}
	message={form?.message}
/>
