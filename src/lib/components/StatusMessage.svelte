<script lang="ts">
	interface Props {
		type: 'success' | 'error';
		text: string;
	}

	let { type, text }: Props = $props();
</script>

<p class={type} role={type === 'error' ? 'alert' : 'status'}>{text}</p>

<style>
	p {
		margin: 0 0 1rem;
		padding: 0.75rem 1rem;
		border-left: 0.25rem solid;
		border-radius: var(--radius);
	}

	.success {
		color: var(--color-success);
		background: var(--color-success-soft);
	}

	.error {
		color: var(--color-error);
		background: var(--color-error-soft);
	}
</style>
