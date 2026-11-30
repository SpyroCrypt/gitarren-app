<script lang="ts">
	import { page } from '$app/state';
	import { ariaCurrent, navItems } from '#lib/navigation.ts';
</script>

<nav aria-label="Hauptnavigation">
	<ul>
		{#each navItems as { href, label } (href)}
			<li>
				<a {href} aria-current={ariaCurrent(href, page.url.pathname)}>{label}</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	nav {
		position: fixed;
		inset: auto 0 0;
		padding: 0.5rem 0.5rem calc(0.5rem + env(safe-area-inset-bottom));
		background: var(--color-background);
	}

	ul {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		max-width: var(--page-width);
		margin: 0 auto;
		padding: 0.25rem;
		list-style: none;
		background: var(--color-surface);
		border-radius: var(--radius);
	}

	a {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 2.75rem;
		color: inherit;
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: none;
		border-radius: var(--radius);
	}

	a[aria-current] {
		background: var(--color-accent-soft);
	}
</style>
