<script lang="ts">
	import CocoaApp from '$lib/cocoa/CocoaApp.svelte';
</script>

<div class="cocoa-page">
	<header class="page-head">
		<span class="eyebrow">Made for sipping</span>
		<h1>ChocoCritique</h1>
		<p class="lead">
			Rate hot chocolates and pains au chocolat, keep track of venues, and compare your favorites.
			Nothing to install: it works on iPhone, Android and desktop.
		</p>
	</header>

	<CocoaApp />

	<p class="note">
		Your ratings are saved in this browser. Ratings may also be shared anonymously, with no name or
		email, to build averages. <a href="/privacy">Privacy policy</a> ·
		<a href="/games">Back to games &amp; apps</a>
	</p>
</div>

<style>
	.page-head {
		text-align: center;
		margin: 2rem auto 2rem;
		max-width: 40rem;
	}

	.page-head h1 {
		margin: 0.3rem 0 0.75rem;
	}

	.lead {
		color: var(--text-muted);
		font-size: 1.15rem;
		margin: 0;
	}

	.note {
		max-width: 40rem;
		margin: 1.5rem auto 0;
		text-align: center;
		color: var(--text-muted);
		font-size: 0.95rem;
	}
</style>
