<script lang="ts">
	// The game is a self-contained page in /static, framed here so its styles and keyboard
	// controls stay separate from the rest of the site.
	let frame: HTMLIFrameElement;

	function fitFrame() {
		const wrap = frame.contentDocument?.getElementById('wrap');
		if (wrap) frame.style.height = `${Math.max(520, wrap.offsetHeight)}px`;
		frame.contentWindow?.focus();
	}

	function watch(node: HTMLIFrameElement) {
		let observer: ResizeObserver | undefined;
		const start = () => {
			const wrap = node.contentDocument?.getElementById('wrap');
			if (!wrap) return;
			fitFrame();
			observer?.disconnect();
			observer = new ResizeObserver(() => {
				node.style.height = `${Math.max(520, wrap.offsetHeight)}px`;
			});
			observer.observe(wrap);
		};
		node.addEventListener('load', start);
		// The frame may finish loading before the page hydrates.
		if (node.contentDocument?.readyState === 'complete') start();
		return {
			destroy() {
				node.removeEventListener('load', start);
				observer?.disconnect();
			}
		};
	}
</script>

<div class="ridgefire-page">
	<header class="page-head">
		<span class="eyebrow">Made for play</span>
		<h1>Ridgefire</h1>
		<p class="lead">Set your angle, mind the wind, and be the last tank standing.</p>
	</header>

	<iframe bind:this={frame} use:watch src="/ridgefire/index.html" title="Ridgefire game"></iframe>

	<p class="note">
		An original game, inspired by classic DOS artillery games like Scorched Earth and Worms.
	</p>
	<p class="note"><a href="/games">Back to games &amp; apps</a></p>
</div>

<style>
	.page-head {
		text-align: center;
		margin: 2rem auto;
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

	iframe {
		display: block;
		width: 100%;
		height: 40rem;
		border: 0;
		border-radius: var(--radius);
	}

	.note {
		margin-top: 1rem;
		text-align: center;
	}
</style>
