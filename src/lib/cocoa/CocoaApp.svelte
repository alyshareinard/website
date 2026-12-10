<script lang="ts">
  import Averages from './components/Averages.svelte';
  import Compare from './components/Compare.svelte';
  import MyRatings from './components/MyRatings.svelte';
  import RatingForm from './components/RatingForm.svelte';
  import Settings from './components/Settings.svelte';
  import Support from './components/Support.svelte';
  import Venues from './components/Venues.svelte';
  import { SUPPORT_ENABLED } from './lib/config';
  import { LANGS, i18n, setLang, t, type Key } from './lib/i18n.svelte';
  import { store } from './lib/store.svelte';
  import type { Rating } from './lib/types';
  import { replaceState } from '$app/navigation';
  import './cocoa.css';

  type Tab = 'ratings' | 'venues' | 'averages' | 'compare' | 'support' | 'settings';

  const TABS: { id: Tab; label: Key }[] = [
    { id: 'ratings', label: 'tab.myRatings' },
    { id: 'venues', label: 'tab.venues' },
    { id: 'averages', label: 'tab.averages' },
    { id: 'compare', label: 'tab.compare' },
    ...(SUPPORT_ENABLED ? [{ id: 'support' as Tab, label: 'tab.support' as Key }] : []),
    { id: 'settings', label: 'tab.settings' },
  ];

  // The active tab lives in the URL hash so reloads and shared links keep working on any static host.
  const fromHash = (): Tab => {
    const id = location.hash.slice(1);
    return TABS.some((x) => x.id === id) ? (id as Tab) : 'ratings';
  };

  let tab = $state<Tab>(fromHash());

  function select(id: Tab) {
    tab = id;
    replaceState(`#${id}`, {});
  }

  let form = $state<{ existing?: Rating; venue?: string } | null>(null);

  function save(rating: Rating) {
    if (form?.existing) store.update(rating);
    else store.add(rating);
  }
</script>

<svelte:window onhashchange={() => (tab = fromHash())} />

<div class="cocoa-app">
<div class="shell">
  <header class="top">
    <a class="brand" href="#ratings" onclick={() => select('ratings')}>
      <img src={`/cocoa/logo.png`} alt="" width="48" height="48" />
      <span>
        <strong>{t('app.title')}</strong>
        <small class="muted">{t('app.tagline')}</small>
      </span>
    </a>
    <div class="langs" role="group" aria-label="Language">
      {#each LANGS as l}
        <button class:active={i18n.lang === l} aria-pressed={i18n.lang === l} onclick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      {/each}
    </div>
  </header>

  <nav aria-label="Sections">
    {#each TABS as item (item.id)}
      <button
        class:active={tab === item.id}
        aria-current={tab === item.id ? 'page' : undefined}
        onclick={() => select(item.id)}
      >
        {t(item.label)}
      </button>
    {/each}
  </nav>

  <div class="content">
    {#if tab === 'ratings'}
      <MyRatings onnew={() => (form = {})} onedit={(r) => (form = { existing: r })} />
    {:else if tab === 'venues'}
      <Venues onnew={(venue) => (form = { venue })} />
    {:else if tab === 'averages'}
      <Averages />
    {:else if tab === 'compare'}
      <Compare />
    {:else if tab === 'support'}
      <Support />
    {:else}
      <Settings />
    {/if}
  </div>
</div>

{#if form}
  <RatingForm
    existing={form.existing}
    prefillVenue={form.venue}
    prefillItemType={form.venue ? 'hotChocolate' : undefined}
    onsave={save}
    onclose={() => (form = null)}
  />
{/if}
</div>

<style>
  .shell {
    max-width: 44rem;
    margin: 0 auto;
    padding: 0 1rem 3rem;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem 0 0.5rem;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: inherit;
    text-decoration: none;
  }

  .brand img {
    border-radius: 12px;
  }

  .brand span {
    display: flex;
    flex-direction: column;
    line-height: 1.2;
  }

  .brand strong {
    font-size: 1.25rem;
    color: var(--accent);
  }

  .langs {
    display: flex;
    border: 1px solid var(--border);
    border-radius: 999px;
    overflow: hidden;
  }

  .langs button {
    padding: 0.3rem 0.7rem;
    background: none;
    border: 0;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--muted);
  }

  .langs button.active {
    background: var(--accent);
    color: var(--accent-contrast);
  }

  nav {
    display: flex;
    gap: 0.25rem;
    margin-bottom: 1.25rem;
    overflow-x: auto;
    border-bottom: 1px solid var(--border);
    scrollbar-width: none;
  }

  nav button {
    flex: none;
    padding: 0.65rem 0.85rem;
    background: none;
    border: 0;
    border-bottom: 3px solid transparent;
    color: var(--muted);
    white-space: nowrap;
  }

  nav button.active {
    border-bottom-color: var(--accent);
    color: var(--text);
    font-weight: 600;
  }
</style>
