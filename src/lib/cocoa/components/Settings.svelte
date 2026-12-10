<script lang="ts">
  import { getDeviceId, replaceDeviceId } from '../lib/deviceId';
  import { LANGS, i18n, setLang, t, type Lang } from '../lib/i18n.svelte';
  import { isUuid } from '../lib/uuid';
  import ConfirmDialog from './ConfirmDialog.svelte';

  let clientId = $state(getDeviceId());
  let copied = $state(false);
  let newId = $state('');
  let error = $state<string | null>(null);
  let notice = $state<string | null>(null);
  let confirming = $state(false);

  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  async function copy() {
    try {
      await navigator.clipboard.writeText(clientId);
    } catch {
      return; // clipboard unavailable (insecure context / denied)
    }
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }

  async function share() {
    try {
      await navigator.share({ text: clientId });
    } catch {
      /* user dismissed the share sheet */
    }
  }

  function askReplace() {
    notice = null;
    if (!isUuid(newId)) {
      error = t('settings.invalid_uuid');
      return;
    }
    error = null;
    confirming = true;
  }

  function replace() {
    if (replaceDeviceId(newId)) {
      clientId = getDeviceId();
      newId = '';
      notice = t('settings.replaced');
    } else {
      error = t('settings.replace_failed');
    }
  }

  const langName: Record<Lang, string> = { en: 'English', fr: 'Français' };
</script>

<div class="page-head"><h2>{t('tab.settings')}</h2></div>

<h3 class="section-title">{t('settings.language')}</h3>
<div class="cc-card pad">
  <select
    aria-label={t('settings.language')}
    value={i18n.lang}
    onchange={(e) => setLang(e.currentTarget.value as Lang)}
  >
    {#each LANGS as l}
      <option value={l}>{langName[l]}</option>
    {/each}
  </select>
</div>

<h3 class="section-title">{t('settings.identity')}</h3>
<div class="cc-card pad">
  <div class="id-row">
    <code>{clientId}</code>
    <button class="cc-btn" onclick={copy}>{copied ? t('settings.copied') : t('settings.copy')}</button>
    {#if canShare}
      <button class="cc-btn" onclick={share}>{t('settings.share')}</button>
    {/if}
  </div>
</div>

<div class="cc-card pad replace">
  <p class="muted small">{t('settings.identity.help')}</p>
  <input
    type="text"
    autocapitalize="none"
    autocomplete="off"
    spellcheck="false"
    placeholder={t('settings.paste_id_placeholder')}
    bind:value={newId}
  />
  <button class="cc-btn cc-btn-danger" onclick={askReplace}>{t('settings.replace_id')}</button>
  {#if error}<p class="error small">{error}</p>{/if}
  {#if notice}<p class="muted small">{notice}</p>{/if}
</div>

{#if confirming}
  <ConfirmDialog
    title={t('settings.replace_confirm_title')}
    message={t('settings.replace_confirm_msg')}
    confirmLabel={t('settings.replace_confirm_yes')}
    onconfirm={replace}
    onclose={() => (confirming = false)}
  />
{/if}

<style>
  .pad {
    padding: 1rem;
  }

  .replace {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.6rem;
    margin-top: 0.75rem;
  }

  .replace input {
    font-size: 0.9rem;
  }

  .id-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
  }

  code {
    flex: 1 1 16rem;
    font-size: 0.85rem;
    word-break: break-all;
    user-select: all;
  }

  .small {
    margin: 0;
    font-size: 0.85rem;
  }
</style>
