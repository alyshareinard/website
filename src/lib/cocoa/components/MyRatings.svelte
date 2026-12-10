<script lang="ts">
  import { store } from '../lib/store.svelte';
  import { t, itemLabel, milkLabel } from '../lib/i18n.svelte';
  import type { Rating } from '../lib/types';
  import ConfirmDialog from './ConfirmDialog.svelte';

  interface Props {
    onnew: () => void;
    onedit: (rating: Rating) => void;
  }

  let { onnew, onedit }: Props = $props();

  let pendingDelete = $state<Rating | null>(null);

  const subtitle = (r: Rating) =>
    [itemLabel(r.itemType), r.venueName, r.itemType === 'hotChocolate' ? milkLabel(r.milk) : null]
      .filter(Boolean)
      .join(' • ');
</script>

<div class="page-head">
  <h2>{t('tab.myRatings')}</h2>
  <button class="cc-btn cc-btn-primary" onclick={onnew}>+ {t('action.add')}</button>
</div>

{#if store.ratings.length === 0}
  <p class="muted empty">{t('ratings.empty')}</p>
{:else}
  <ul class="list cc-card">
    {#each store.ratings as rating (rating.id)}
      <li class="row">
        <button class="main" onclick={() => onedit(rating)} aria-label="{t('action.edit')}: {rating.drinkName}">
          <span class="name">{rating.drinkName}</span>
          <span class="muted sub">{subtitle(rating)}</span>
        </button>
        <span class="stars" aria-label="{rating.overall} / 5">{'★'.repeat(rating.overall)}</span>
        <button
          class="icon"
          onclick={() => (pendingDelete = rating)}
          aria-label="{t('action.delete')}: {rating.drinkName}"
          title={t('action.delete')}
        >
          🗑
        </button>
      </li>
    {/each}
  </ul>
  <p class="muted small">{t('ratings.storedLocally')}</p>
{/if}

{#if pendingDelete}
  {@const target = pendingDelete}
  <ConfirmDialog
    title={t('delete.confirm.title')}
    message={t('delete.confirm.message')}
    confirmLabel={t('delete.confirm.delete')}
    onconfirm={() => store.remove(target.id)}
    onclose={() => (pendingDelete = null)}
  />
{/if}

<style>
  .empty {
    padding: 2rem 0;
    text-align: center;
  }

  .main {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.1rem;
    min-width: 0;
    padding: 0;
    background: none;
    border: 0;
    text-align: left;
  }

  .name {
    font-weight: 600;
  }

  .sub {
    font-size: 0.85rem;
  }

  .icon {
    padding: 0.3rem;
    background: none;
    border: 0;
    border-radius: 8px;
    opacity: 0.6;
  }

  .icon:hover {
    opacity: 1;
    background: var(--surface-2);
  }

  .small {
    margin-top: 0.75rem;
    font-size: 0.8rem;
  }
</style>
