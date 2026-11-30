<script lang="ts">
	interface Props {
		text: string;
		actionHref: string;
		actionLabel: string;
	}

	let { text, actionHref, actionLabel }: Props = $props();
</script>

<div>
	<p>{text}</p>
	<a class="button" href={actionHref}>{actionLabel}</a>
</div>

<style>
	div {
		padding: 1.5rem 1rem;
		text-align: center;
		background: var(--color-surface);
		border-radius: var(--radius);
	}

	p {
		margin: 0 0 1rem;
	}
</style>
