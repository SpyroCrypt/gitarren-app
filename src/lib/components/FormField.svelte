<script lang="ts">
	import type { Snippet } from 'svelte';

	interface ControlAttributes {
		id: string;
		'aria-invalid': 'true' | undefined;
		'aria-describedby': string | undefined;
	}

	interface Props {
		id: string;
		label: string;
		error?: string;
		/** The input element. Must spread the given attributes. */
		control: Snippet<[ControlAttributes]>;
	}

	let { id, label, error, control }: Props = $props();

	const errorId = $derived(`${id}-error`);
</script>

<div>
	<label for={id}>{label}</label>
	{@render control({
		id,
		'aria-invalid': error ? 'true' : undefined,
		'aria-describedby': error ? errorId : undefined
	})}
	{#if error}
		<p id={errorId}>{error}</p>
	{/if}
</div>

<style>
	div {
		margin-bottom: 1rem;
	}

	label {
		display: block;
		margin-bottom: 0.25rem;
		font-weight: 600;
	}

	p {
		margin: 0.25rem 0 0;
		color: var(--color-error);
	}
</style>
