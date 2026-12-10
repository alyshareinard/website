<script lang="ts">
  import { onMount } from 'svelte';
  import { fetchAverages, fetchVenueAverages } from '../lib/supabase';
  import { t } from '../lib/i18n.svelte';
  import type { DrinkAverage, VenueAverage } from '../lib/types';
  import AverageRow from './AverageRow.svelte';

  let global = $state<DrinkAverage[]>([]);
  let byVenue = $state<VenueAverage[]>([]);
  let loading = $state(false);
  let failed = $state(false);

  async function load() {
    loading = true;
    failed = false;
    // Independent requests: one failing (e.g. a missing view) shouldn't blank the other section.
    const [g, v] = await Promise.allSettled([fetchAverages(), fetchVenueAverages()]);
    if (g.status === 'fulfilled') global = g.value.sort((a, b) => b.overallAvg - a.overallAvg);
    if (v.status === 'fulfilled') byVenue = v.value.sort((a, b) => b.overallAvg - a.overallAvg);
    failed = g.status === 'rejected' && v.status === 'rejected';
    for (const r of [g, v]) if (r.status === 'rejected') console.warn(r.reason);
    loading = false;
  }

  onMount(load);
</script>

<div class="page-head">
  <h2>{t('tab.compare')}</h2>
  <button class="cc-btn" onclick={load} disabled={loading}>↻ {t('action.refresh')}</button>
</div>

{#if failed}
  <p class="error">{t('status.loadError')}</p>
{:else}
  <h3 class="section-title">{t('compare.global')}</h3>
  {#if global.length === 0}
    <p class="muted">{loading ? t('status.loading') : t('compare.noData')}</p>
  {:else}
    <ul class="list cc-card">
      {#each global as row (row.drinkName)}
        <AverageRow name={row.drinkName} avg={row.overallAvg} />
      {/each}
    </ul>
  {/if}

  <h3 class="section-title">{t('compare.byVenue')}</h3>
  {#if byVenue.length === 0}
    <p class="muted">{loading ? t('status.loading') : t('compare.noData')}</p>
  {:else}
    <ul class="list cc-card">
      {#each byVenue as row (`${row.venueName ?? ''}|${row.drinkName}`)}
        <AverageRow name={row.drinkName} avg={row.overallAvg} venue={row.venueName} />
      {/each}
    </ul>
  {/if}
{/if}
