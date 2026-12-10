<script lang="ts">
  interface Props {
    value: number;
    label: string;
    onchange: (value: number) => void;
  }

  let { value, label, onchange }: Props = $props();
</script>

<div class="stars-row" role="radiogroup" aria-label={label}>
  {#each [1, 2, 3, 4, 5] as i}
    <button
      type="button"
      role="radio"
      aria-checked={i === value}
      aria-label={String(i)}
      class:on={i <= value}
      onclick={() => onchange(i)}
    >
      {i <= value ? '★' : '☆'}
    </button>
  {/each}
</div>

<style>
  .stars-row {
    display: inline-flex;
    gap: 0.15rem;
  }

  button {
    padding: 0.1rem 0.15rem;
    background: none;
    border: 0;
    font-size: 1.6rem;
    line-height: 1;
    color: var(--gold);
  }

  button:not(.on) {
    opacity: 0.55;
  }
</style>
