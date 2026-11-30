<script lang="ts">
	interface Props {
		title: string;
		/** Parent page. Shows a back link if set. */
		backHref?: string;
	}

	let { title, backHref }: Props = $props();
</script>

<svelte:head>
	<title>{title} – Gitarren-Lern-App</title>
</svelte:head>

<header>
	{#if backHref}
		<a href={backHref}>Zurück</a>
	{/if}
	<h1>{title}</h1>
</header>

<style>
	header {
		margin-bottom: 1.5rem;
	}

	a {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		padding: 0 1rem;
		color: inherit;
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: none;
		background: var(--color-surface);
		border-radius: var(--radius);
	}

	h1 {
		margin: 0.5rem 0 0;
		font-size: 1.5rem;
		text-align: center;
		overflow-wrap: anywhere;
	}
</style>
