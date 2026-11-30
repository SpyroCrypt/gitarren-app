<script lang="ts">
	interface Props {
		label: string;
		pending: boolean;
		pendingLabel?: string;
	}

	let { label, pending, pendingLabel = 'Wird gespeichert …' }: Props = $props();
</script>

<button class="button" disabled={pending}>{pending ? pendingLabel : label}</button>

<style>
	button {
		width: 100%;
		cursor: pointer;
	}

	button:disabled {
		opacity: 0.7;
		cursor: default;
	}
</style>
