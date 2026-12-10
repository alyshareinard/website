<script lang="ts">
  import { onMount } from 'svelte';
  import { store } from '../lib/store.svelte';
  import { i18n, t, itemLabel, milkLabel } from '../lib/i18n.svelte';
  import {
    ITEM_TYPES,
    MILK_TYPES,
    drinkDisplayName,
    type ItemType,
    type MilkType,
    type Rating,
  } from '../lib/types';
  import { uuid } from '../lib/uuid';
  import StarRating from './StarRating.svelte';

  interface Props {
    existing?: Rating;
    prefillVenue?: string;
    prefillItemType?: ItemType;
    onsave: (rating: Rating) => void;
    onclose: () => void;
  }

  let { existing, prefillVenue, prefillItemType, onsave, onclose }: Props = $props();

  const ADD_NEW = '__ADD_NEW__';

  // The form edits a private copy; the props are only read once, as initial values.
  // svelte-ignore state_referenced_locally
  const initial = existing;
  // svelte-ignore state_referenced_locally
  const startVenue = initial?.venueName ?? prefillVenue ?? '';
  // svelte-ignore state_referenced_locally
  const startType: ItemType = initial?.itemType ?? prefillItemType ?? 'hotChocolate';

  let itemType = $state<ItemType>(startType);
  let venueName = $state(startVenue);
  let drinkName = $state(initial?.drinkName ?? '');
  let selectedDrink = $state('');
  let milk = $state<MilkType>(initial?.milk ?? 'vache');
  let overall = $state(initial?.overall ?? 3);
  let cocoaIntensity = $state(initial?.cocoaIntensity ?? 3);
  let sweetBitterBalance = $state(initial?.sweetBitterBalance ?? 3);
  let texture = $state(initial?.texture ?? 3);
  let complexity = $state(initial?.complexity ?? 0); // 0 means "not rated"
  let notes = $state(initial?.notes ?? '');

  let dlg: HTMLDialogElement;
  onMount(() => dlg.showModal());

  const options = $derived(store.drinksAt(venueName));
  const optionNames = $derived(options.map(drinkDisplayName));

  // Pick the initial selection, and re-pick when drinks finish loading, until the user touches the form.
  let touched = false;
  $effect(() => {
    const names = optionNames;
    if (touched) return;
    if (initial) {
      selectedDrink = names.includes(initial.drinkName) ? initial.drinkName : ADD_NEW;
      drinkName = initial.drinkName;
    } else {
      selectedDrink = names[0] ?? ADD_NEW;
      drinkName = selectedDrink === ADD_NEW ? '' : selectedDrink;
    }
  });

  function onVenueInput(value: string) {
    touched = true;
    venueName = value;
    const names = optionNames;
    if (selectedDrink !== ADD_NEW && names.includes(selectedDrink)) return; // still valid
    if (selectedDrink === ADD_NEW && drinkName.trim()) return; // keep the user's custom name
    selectedDrink = names[0] ?? ADD_NEW;
    drinkName = selectedDrink === ADD_NEW ? '' : selectedDrink;
  }

  function onPick(value: string) {
    touched = true;
    selectedDrink = value;
    if (value !== ADD_NEW) drinkName = value;
  }

  const description = $derived.by(() => {
    if (!selectedDrink || selectedDrink === ADD_NEW) return null;
    const drink =
      options.find((d) => drinkDisplayName(d) === selectedDrink) ??
      store.drinks.find((d) => drinkDisplayName(d) === selectedDrink);
    if (!drink) return null;
    return i18n.lang === 'fr'
      ? (drink.descriptionFr ?? drink.descriptionEn)
      : (drink.descriptionEn ?? drink.descriptionFr);
  });

  const canSave = $derived(drinkName.trim().length > 0);

  /** "Name (63%)" -> { name: "Name", percent: 63 }; anything else is all name. */
  function parseNameAndPercent(input: string): { name: string; percent: number | null } {
    const m = input.match(/^(.*?)\s*\((\d{1,3})%\)\s*$/);
    return m ? { name: m[1].trim(), percent: Number(m[2]) } : { name: input, percent: null };
  }

  function save() {
    if (!canSave) return;
    const name = drinkName.trim();
    const venue = venueName.trim();

    // A custom hot chocolate joins the shared list so it can be picked next time.
    if (itemType === 'hotChocolate' && selectedDrink === ADD_NEW) {
      const { name: n, percent } = parseNameAndPercent(name);
      store.addDrink({ name: n, percent, venueName: venue || null });
    }

    onsave({
      id: initial?.id ?? uuid().toUpperCase(),
      drinkName: name,
      venueName: venue || undefined,
      itemType,
      milk,
      overall,
      cocoaIntensity,
      sweetBitterBalance,
      texture,
      complexity: complexity > 0 ? complexity : undefined,
      notes: notes.trim() ? notes : undefined,
      createdAt: initial?.createdAt ?? new Date().toISOString(),
      locale: initial?.locale ?? navigator.language ?? 'en',
    });
    dlg.close();
  }
</script>

<dialog bind:this={dlg} onclose={onclose} aria-labelledby="form-title">
  <form
    onsubmit={(e) => {
      e.preventDefault();
      save();
    }}
  >
    <header>
      <h3 id="form-title">{t(initial ? 'form.title.edit' : 'form.title')}</h3>
    </header>

    <div class="content">
      <section>
        <h4>{t('form.drinkName')}</h4>

        <label class="field">
          <span>{t('form.itemType')}</span>
          <select
            value={itemType}
            onchange={(e) => {
              touched = true;
              itemType = e.currentTarget.value as ItemType;
            }}
          >
            {#each ITEM_TYPES as type}
              <option value={type}>{itemLabel(type)}</option>
            {/each}
          </select>
        </label>

        <label class="field">
          <span>{t('form.venue')}</span>
          <input
            type="text"
            list="venue-list"
            autocomplete="off"
            value={venueName}
            oninput={(e) => onVenueInput(e.currentTarget.value)}
          />
          <datalist id="venue-list">
            {#each store.venues as v}
              <option value={v}></option>
            {/each}
          </datalist>
        </label>

        {#if itemType === 'hotChocolate'}
          <label class="field">
            <span>{t('form.selectDrink')}</span>
            <select value={selectedDrink} onchange={(e) => onPick(e.currentTarget.value)}>
              {#each optionNames as name}
                <option value={name}>{name}</option>
              {/each}
              <option value={ADD_NEW}>{t('form.addNewDrink')}</option>
            </select>
          </label>
          {#if description}
            <p class="muted small">{description}</p>
          {/if}
          {#if selectedDrink === ADD_NEW}
            <label class="field">
              <span class="sr-only">{t('form.customDrinkName')}</span>
              <input
                type="text"
                placeholder={t('form.customDrinkName')}
                value={drinkName}
                oninput={(e) => {
                  touched = true;
                  drinkName = e.currentTarget.value;
                }}
              />
            </label>
          {/if}

          <label class="field">
            <span>{t('form.milk')}</span>
            <select bind:value={milk}>
              {#each MILK_TYPES as m}
                <option value={m}>{milkLabel(m)}</option>
              {/each}
            </select>
          </label>
        {:else}
          <label class="field">
            <span class="sr-only">{t('form.customDrinkName')}</span>
            <input
              type="text"
              placeholder={t('form.customDrinkName')}
              value={drinkName}
              oninput={(e) => {
                touched = true;
                drinkName = e.currentTarget.value;
              }}
            />
          </label>
        {/if}
      </section>

      <section>
        <h4>{t('form.ratings')}</h4>
        <div class="star-row">
          <span>{t('form.overall')}</span>
          <StarRating label={t('form.overall')} value={overall} onchange={(v) => (overall = v)} />
        </div>
        <div class="star-row">
          <span>{t('form.intensity')}</span>
          <StarRating
            label={t('form.intensity')}
            value={cocoaIntensity}
            onchange={(v) => (cocoaIntensity = v)}
          />
        </div>
        <div class="star-row">
          <span>{t('form.balance')}</span>
          <StarRating
            label={t('form.balance')}
            value={sweetBitterBalance}
            onchange={(v) => (sweetBitterBalance = v)}
          />
        </div>
        <div class="star-row">
          <span>{t('form.texture')}</span>
          <StarRating label={t('form.texture')} value={texture} onchange={(v) => (texture = v)} />
        </div>

        <label class="toggle">
          <input
            type="checkbox"
            checked={complexity > 0}
            onchange={(e) => (complexity = e.currentTarget.checked ? 3 : 0)}
          />
          <span>{t('form.complexity.toggle')}</span>
        </label>
        {#if complexity > 0}
          <div class="star-row">
            <span>{t('form.complexity')}</span>
            <StarRating
              label={t('form.complexity')}
              value={complexity}
              onchange={(v) => (complexity = v)}
            />
          </div>
        {/if}
      </section>

      <section>
        <h4>{t('form.notes')}</h4>
        <textarea bind:value={notes} aria-label={t('form.notes')}></textarea>
      </section>
    </div>

    <footer>
      <button class="cc-btn" type="button" onclick={() => dlg.close()}>{t('action.cancel')}</button>
      <button class="cc-btn cc-btn-primary" type="submit" disabled={!canSave}>{t('action.save')}</button>
    </footer>
  </form>
</dialog>

<style>
  form {
    display: flex;
    flex-direction: column;
    max-height: calc(100dvh - 2rem);
  }

  header,
  footer {
    padding: 0.9rem 1.25rem;
  }

  header {
    border-bottom: 1px solid var(--border);
  }

  footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    border-top: 1px solid var(--border);
  }

  .content {
    flex: 1;
    overflow-y: auto;
    padding: 0.25rem 1.25rem 1rem;
  }

  h4 {
    margin: 1.1rem 0 0.5rem;
    font-size: 0.8rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .field {
    display: block;
    margin-bottom: 0.7rem;
  }

  .field > span:not(.sr-only) {
    display: block;
    margin-bottom: 0.2rem;
    font-size: 0.9rem;
    color: var(--muted);
  }

  .small {
    margin: -0.2rem 0 0.7rem;
    font-size: 0.85rem;
  }

  .star-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.3rem 0;
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
