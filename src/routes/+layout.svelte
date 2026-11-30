<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import BottomNav from '#lib/components/BottomNav.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	{@render children()}
</main>

<BottomNav />

<style>
	main {
		max-width: var(--page-width);
		margin: 0 auto;
		/* Keep the content clear of the fixed navigation. */
		padding: 1rem 1rem calc(var(--nav-height) + 1rem + env(safe-area-inset-bottom));
	}
</style>
