<script lang="ts">
  interface Props {
    name: string;
    avg: number;
    venue?: string | null;
  }

  let { name, avg, venue }: Props = $props();
</script>

<li class="row">
  <div class="text">
    <span>{name}</span>
    {#if venue}<span class="muted sub">{venue}</span>{/if}
  </div>
  <span class="stars">{avg.toFixed(1)} ★</span>
</li>

<style>
  .text {
    display: flex;
    flex-direction: column;
  }

  .sub {
    font-size: 0.85rem;
  }
</style>
