<script lang="ts">
	import { enhance } from '$app/forms';
	import FormField from '#lib/components/FormField.svelte';
	import StatusMessage from '#lib/components/StatusMessage.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';
	import type { IsoDate } from '#lib/dates.ts';
	import {
		DATE_MIN,
		NOTE_MAX_LENGTH,
		type JournalFormErrors,
		type JournalFormValues
	} from '#lib/journal-validation.ts';

	interface Props {
		values: JournalFormValues;
		today: IsoDate;
		errors?: JournalFormErrors;
		/** Shown above the form if the entry was not saved. */
		message?: string;
	}

	let { values, today, errors = {}, message }: Props = $props();

	let pending = $state(false);
	let failed = $state(false);

	const shownMessage = $derived(
		failed
			? 'Das Speichern hat nicht geklappt. Deine Eingaben sind noch da, bitte versuche es nochmals.'
			: message
	);
</script>

{#if shownMessage}
	<StatusMessage type="error" text={shownMessage} />
{/if}

<!-- The server validates, so that all error messages are German and look the same. -->
<form
	method="POST"
	action="?/save"
	novalidate
	use:enhance={({ cancel }) => {
		// The button is only disabled after the next render, so a fast second click gets here.
		if (pending) return cancel();
		pending = true;
		return async ({ result, update }) => {
			// Stay on the form instead of showing the error page, which would discard the input.
			failed = result.type === 'error';
			if (!failed) await update({ reset: false });
			pending = false;
		};
	}}
>
	<FormField id="date" label="Datum" error={errors.date}>
		{#snippet control(attributes)}
			<input
				{...attributes}
				type="date"
				name="date"
				value={values.date}
				min={DATE_MIN}
				max={today}
				required
			/>
		{/snippet}
	</FormField>

	<FormField id="durationMinutes" label="Dauer in Minuten" error={errors.durationMinutes}>
		{#snippet control(attributes)}
			<!-- Not type="number": browsers would drop invalid input instead of sending it. -->
			<input
				{...attributes}
				type="text"
				inputmode="numeric"
				name="durationMinutes"
				value={values.durationMinutes}
				autocomplete="off"
				required
			/>
		{/snippet}
	</FormField>

	<FormField id="note" label="Notiz (freiwillig)" error={errors.note}>
		{#snippet control(attributes)}
			<textarea
				{...attributes}
				name="note"
				value={values.note}
				rows="4"
				maxlength={NOTE_MAX_LENGTH}
				placeholder="Was hast du gelernt?"
			></textarea>
		{/snippet}
	</FormField>

	<SubmitButton label="Speichern" {pending} />
</form>

<style>
	input,
	textarea {
		width: 100%;
		min-height: 2.75rem;
		padding: 0.5rem 0.75rem;
		color: inherit;
		font: inherit;
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
	}

	textarea {
		resize: vertical;
	}

	[aria-invalid='true'] {
		border-color: var(--color-error);
	}
</style>
