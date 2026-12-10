<script lang="ts">
  import { onMount } from 'svelte';
  import { fetchAverages } from '../lib/supabase';
  import { t } from '../lib/i18n.svelte';
  import type { DrinkAverage } from '../lib/types';
  import AverageRow from './AverageRow.svelte';

  let rows = $state<DrinkAverage[]>([]);
  let loading = $state(false);
  let failed = $state(false);

  async function load() {
    loading = true;
    failed = false;
    try {
      rows = (await fetchAverages()).sort((a, b) => b.overallAvg - a.overallAvg);
    } catch (err) {
      console.warn(err);
      failed = true;
    } finally {
      loading = false;
    }
  }

  onMount(load);
</script>

<div class="page-head">
  <h2>{t('tab.averages')}</h2>
  <button class="cc-btn" onclick={load} disabled={loading}>↻ {t('action.refresh')}</button>
</div>

{#if failed}
  <p class="error">{t('status.loadError')}</p>
{:else if loading && rows.length === 0}
  <p class="muted">{t('status.loading')}</p>
{:else if rows.length === 0}
  <p class="muted">{t('compare.noData')}</p>
{:else}
  <ul class="list cc-card">
    {#each rows as row (row.drinkName)}
      <AverageRow name={row.drinkName} avg={row.overallAvg} />
    {/each}
  </ul>
{/if}
