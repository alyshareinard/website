<script lang="ts">
	let { game }: { game: string } = $props();
</script>

<div class="art {game}" aria-hidden="true">
	{#if game === 'mahjong'}
		<span class="tile t1"><b class="red">中</b></span>
		<span class="tile t2"><b class="green">發</b></span>
		<span class="tile t3"><b class="blue">三<br />萬</b></span>
	{:else if game === 'keesh'}
		<span class="playing c1"><b>9</b><i>9</i></span>
		<span class="playing c2 back"></span>
		<span class="playing c3"><b>4</b><i>4</i></span>
	{:else if game === 'cocoa-rater'}
		<span class="mug"><i class="steam s1"></i><i class="steam s2"></i><i class="handle"></i></span>
		<span class="stars">★★★★☆</span>
	{:else if game === 'ridgefire'}
		<svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice">
			<circle cx="152" cy="28" r="12" fill="#ffe0a3" />
			<path d="M0 78 L30 62 L62 74 L98 52 L135 82 L170 66 L200 76 V110 H0Z" fill="#7a4a32" />
			<path d="M46 62 Q100 -8 146 74" fill="none" stroke="#fff" stroke-dasharray="3 5" />
			<path d="M32 62 a8 8 0 0 1 16 0z M27 62 h26 v7 h-26z M42 57 l10 -9 3 3 -10 9z" fill="#4db8ff" />
			<circle cx="146" cy="74" r="11" fill="#ffb23e" />
			<circle cx="146" cy="74" r="5" fill="#fff" />
		</svg>
	{/if}
</div>

<style>
	.art {
		position: relative;
		height: 11rem;
		border-radius: var(--radius);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		isolation: isolate;
	}

	.art.mahjong {
		background: radial-gradient(circle at 30% 20%, #1f8f6a, #0d4a3a 70%);
	}

	.art.keesh {
		background: radial-gradient(circle at 70% 20%, #0f6f75, #0a3038 70%);
	}

	.art.cocoa-rater {
		background: radial-gradient(circle at 50% 15%, #8a4a2c, #3a1f14 72%);
		flex-direction: column;
		gap: 0.7rem;
	}

	.art.ridgefire {
		background: linear-gradient(#1d1b4a, #a5486a 60%, #ffb36b);
	}

	.ridgefire svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	/* Hot chocolate mug */
	.mug {
		position: relative;
		width: 4.6rem;
		height: 3.6rem;
		margin-top: 0.8rem;
		border-radius: 0.4rem 0.4rem 1.6rem 1.6rem;
		background: linear-gradient(#fbf7ea, #e9dfc8);
		box-shadow: 0 0.8rem 1.2rem rgba(0, 0, 0, 0.4);
	}

	.mug::before {
		content: '';
		position: absolute;
		inset: 0.3rem 0.3rem auto;
		height: 0.7rem;
		border-radius: 0.5rem;
		background: #5a2e1b;
	}

	.handle {
		position: absolute;
		right: -1.1rem;
		top: 0.7rem;
		width: 1.5rem;
		height: 1.7rem;
		border: 0.35rem solid #e9dfc8;
		border-left: 0;
		border-radius: 0 1rem 1rem 0;
	}

	.steam {
		position: absolute;
		top: -1.5rem;
		width: 0.35rem;
		height: 1.2rem;
		border-radius: 1rem;
		background: rgba(255, 255, 255, 0.45);
	}

	.s1 {
		left: 1.4rem;
		transform: rotate(-8deg);
	}

	.s2 {
		left: 2.9rem;
		transform: rotate(8deg);
	}

	.stars {
		color: #f0b429;
		letter-spacing: 0.15em;
		font-size: 1.2rem;
	}

	/* Mahjong tiles */
	.tile {
		width: 4.2rem;
		height: 5.6rem;
		margin: 0 -0.35rem;
		border-radius: 0.6rem;
		background: linear-gradient(#fbf7ea, #ece5cf);
		box-shadow:
			0 0.4rem 0 #1b7a58,
			0 0.9rem 1.2rem rgba(0, 0, 0, 0.4);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: 'Noto Serif CJK SC', 'Songti SC', 'PingFang SC', 'Hiragino Mincho ProN', serif;
		transition: transform 0.3s ease;
	}

	.tile b {
		font-size: 2.6rem;
		line-height: 1;
		text-align: center;
	}

	.tile .red {
		color: #c8322f;
	}
	.tile .green {
		color: #1f8a4c;
	}
	.tile .blue {
		color: #244b9a;
		font-size: 1.7rem;
		line-height: 1.15;
	}

	.t1 {
		transform: rotate(-8deg) translateY(0.3rem);
	}
	.t2 {
		transform: translateY(-0.4rem);
		z-index: 2;
	}
	.t3 {
		transform: rotate(8deg) translateY(0.3rem);
	}

	/* Playing cards */
	.playing {
		width: 4.6rem;
		height: 6.4rem;
		margin: 0 -0.3rem;
		border-radius: 0.6rem;
		background: #fbfaf5;
		box-shadow: 0 0.8rem 1.2rem rgba(0, 0, 0, 0.4);
		position: relative;
		transition: transform 0.3s ease;
		font-family: var(--font-display);
	}

	.playing b {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		font-size: 2.6rem;
		color: #c8322f;
	}

	.playing i {
		position: absolute;
		top: 0.35rem;
		left: 0.5rem;
		font-style: normal;
		font-weight: 700;
		font-size: 0.95rem;
		color: #c8322f;
	}

	.c3 b,
	.c3 i {
		color: #0f6f75;
	}

	.playing.back {
		background:
			repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.18) 0 6px, transparent 6px 12px),
			linear-gradient(#ffa55a, #e8843a);
		border: 0.3rem solid #fbfaf5;
		z-index: 2;
	}

	.c1 {
		transform: rotate(-12deg) translate(-0.4rem, 0.4rem);
	}
	.c2 {
		transform: translateY(-0.5rem);
	}
	.c3 {
		transform: rotate(12deg) translate(0.4rem, 0.4rem);
	}
</style>
