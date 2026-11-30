<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '#lib/components/PageHeader.svelte';

	// Own texts instead of page.error.message, which is English by default.
	const texts = $derived.by(() => {
		switch (page.status) {
			case 404:
				return {
					title: 'Seite nicht gefunden',
					text: 'Diese Seite gibt es nicht oder sie wurde entfernt.'
				};
			case 503:
				return {
					title: 'Keine Verbindung',
					text: 'Die Daten sind gerade nicht erreichbar. Bitte versuche es später nochmals.'
				};
			default:
				return {
					title: 'Etwas ist schiefgelaufen',
					text: 'Bitte lade die Seite neu oder versuche es später nochmals.'
				};
		}
	});
</script>

<PageHeader title={texts.title} />

<p>{texts.text}</p>
<p><a href="/">Zur Startseite</a></p>

<style>
	p {
		text-align: center;
	}

	a {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		color: inherit;
		font-weight: 600;
	}
</style>
