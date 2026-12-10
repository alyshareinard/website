<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '../lib/i18n.svelte';

  interface Props {
    title: string;
    message: string;
    confirmLabel: string;
    onconfirm: () => void;
    onclose: () => void;
  }

  let { title, message, confirmLabel, onconfirm, onclose }: Props = $props();

  let dlg: HTMLDialogElement;
  onMount(() => dlg.showModal());
</script>

<dialog bind:this={dlg} onclose={onclose} aria-labelledby="confirm-title">
  <div class="body">
    <h3 id="confirm-title">{title}</h3>
    <p class="muted">{message}</p>
    <div class="actions">
      <button class="cc-btn" type="button" onclick={() => dlg.close()}>{t('action.cancel')}</button>
      <button
        class="cc-btn cc-btn-danger"
        type="button"
        onclick={() => {
          onconfirm();
          dlg.close();
        }}
      >
        {confirmLabel}
      </button>
    </div>
  </div>
</dialog>

<style>
  dialog {
    width: min(24rem, calc(100vw - 2rem));
  }

  .body {
    padding: 1.25rem;
  }

  p {
    margin: 0.5rem 0 1.25rem;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
</style>
