<script lang="ts">
  import { store } from '../lib/store.svelte';
  import { i18n, t } from '../lib/i18n.svelte';
  import { drinkDisplayName } from '../lib/types';

  interface Props {
    /** Open the rating form pre-filled with this venue. */
    onnew: (venue: string) => void;
  }

  let { onnew }: Props = $props();

  let selected = $state<string | null>(null);

  const drinks = $derived(selected ? store.drinksAt(selected) : []);

  const describe = (d: { descriptionEn?: string | null; descriptionFr?: string | null }) =>
    i18n.lang === 'fr' ? (d.descriptionFr ?? d.descriptionEn) : (d.descriptionEn ?? d.descriptionFr);
</script>

{#if selected}
  <div class="page-head">
    <button class="cc-btn" onclick={() => (selected = null)}>← {t('action.back')}</button>
    <h2>{selected}</h2>
    <button class="cc-btn cc-btn-primary" onclick={() => onnew(selected!)}>+ {t('venues.new_rating')}</button>
  </div>

  {#if drinks.length === 0}
    <p class="muted">{t('venues.no_drinks')}</p>
  {:else}
    <ul class="list cc-card">
      {#each drinks as drink (drink.id ?? drink.name)}
        <li class="row">
          <div class="text">
            <span>{drinkDisplayName(drink)}</span>
            {#if describe(drink)}<span class="muted sub">{describe(drink)}</span>{/if}
          </div>
        </li>
      {/each}
    </ul>
  {/if}
{:else}
  <div class="page-head">
    <h2>{t('tab.venues')}</h2>
    <button class="cc-btn" onclick={() => store.loadDrinks()} disabled={store.drinksLoading}>
      ↻ {t('action.refresh')}
    </button>
  </div>

  {#if store.drinksLoading && store.venues.length === 0}
    <p class="muted">{t('status.loading')}</p>
  {:else if store.venues.length === 0}
    <p class="muted">{t('venues.empty')}</p>
  {:else}
    <ul class="list cc-card">
      {#each store.venues as venue (venue)}
        <li class="row">
          <button class="venue" onclick={() => (selected = venue)}>{venue}</button>
          <button class="cc-btn" onclick={() => onnew(venue)}>+ {t('venues.new_rating')}</button>
        </li>
      {/each}
    </ul>
  {/if}
{/if}

<style>
  .venue {
    flex: 1;
    padding: 0.2rem 0;
    background: none;
    border: 0;
    text-align: left;
    font-weight: 600;
  }

  .text {
    display: flex;
    flex-direction: column;
  }

  .sub {
    font-size: 0.85rem;
  }
</style>
