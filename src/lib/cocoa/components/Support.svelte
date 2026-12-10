<script lang="ts">
  import { t } from '../lib/i18n.svelte';
  import { COCOA_TIP_URL, PAIN_TIP_URL } from '../lib/config';
</script>

<div class="support">
  <div class="cup" aria-hidden="true">☕</div>
  <h2>{t('support.title')}</h2>
  <p class="muted">{t('support.subtitle')}</p>

  <div class="buttons">
    {#if COCOA_TIP_URL}
      <a class="cc-btn cc-btn-primary" href={COCOA_TIP_URL} target="_blank" rel="noopener noreferrer">
        {t('support.buy_cocoa_button')}
      </a>
    {/if}
    {#if PAIN_TIP_URL}
      <a class="cc-btn cc-btn-primary" href={PAIN_TIP_URL} target="_blank" rel="noopener noreferrer">
        {t('support.buy_pain_button')}
      </a>
    {/if}
  </div>
</div>

<style>
  .support {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 2rem 1rem;
    text-align: center;
  }

  .cup {
    font-size: 3.5rem;
  }

  .buttons {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }
</style>
