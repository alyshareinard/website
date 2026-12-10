import { DEFAULT_DRINKS } from './defaultDrinks';
import * as cloud from './supabase';
import type { Drink, Rating } from './types';

const RATINGS_KEY = 'choco.ratings';

function loadRatings(): Rating[] {
  try {
    const raw = localStorage.getItem(RATINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Rating[];
    return Array.isArray(parsed)
      ? parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : [];
  } catch {
    return [];
  }
}

const sameText = (a: string | null | undefined, b: string | null | undefined) =>
  (a ?? '').trim().toLowerCase() === (b ?? '').trim().toLowerCase();

/** Fire-and-forget cloud sync: local state is the source of truth, so failures are only logged. */
function sync(label: string, op: Promise<unknown>) {
  if (!cloud.cloudEnabled) return;
  op.catch((err) => console.warn(`[sync] ${label} failed`, err));
}

class RatingStore {
  ratings = $state<Rating[]>(loadRatings());
  drinks = $state<Drink[]>([]);
  drinksLoading = $state(false);

  constructor() {
    void this.loadDrinks();
  }

  /** Distinct, sorted venue names known from the drinks list. */
  get venues(): string[] {
    const seen = new Map<string, string>();
    for (const d of this.drinks) {
      const v = d.venueName?.trim();
      if (v && !seen.has(v.toLowerCase())) seen.set(v.toLowerCase(), v);
    }
    return [...seen.values()].sort((a, b) => a.localeCompare(b));
  }

  drinksAt(venue: string): Drink[] {
    const v = venue.trim();
    return v ? this.drinks.filter((d) => sameText(d.venueName, v)) : [];
  }

  private persist() {
    try {
      localStorage.setItem(RATINGS_KEY, JSON.stringify(this.ratings));
    } catch (err) {
      console.warn('Could not save ratings locally', err);
    }
  }

  add(rating: Rating) {
    this.ratings.unshift(rating);
    this.persist();
    sync('insert rating', cloud.insertRating(rating));
  }

  update(rating: Rating) {
    const i = this.ratings.findIndex((r) => r.id === rating.id);
    if (i < 0) return;
    this.ratings[i] = rating;
    this.persist();
    sync('update rating', cloud.updateRating(rating));
  }

  remove(id: string) {
    const i = this.ratings.findIndex((r) => r.id === id);
    if (i < 0) return;
    this.ratings.splice(i, 1);
    this.persist();
    sync('delete rating', cloud.deleteRating(id));
  }

  async loadDrinks() {
    this.drinksLoading = true;
    try {
      const remote = cloud.cloudEnabled ? await cloud.fetchDrinks() : [];
      this.drinks = remote.length ? remote : DEFAULT_DRINKS;
    } catch (err) {
      console.warn('Could not load drinks, using built-in list', err);
      this.drinks = DEFAULT_DRINKS;
    } finally {
      this.drinksLoading = false;
    }
  }

  addDrink(drink: Drink) {
    if (this.drinks.some((d) => sameText(d.name, drink.name) && sameText(d.venueName, drink.venueName))) {
      return; // already known: don't create duplicate rows
    }
    this.drinks.push(drink);
    sync('insert drink', cloud.insertDrink(drink));
  }
}

export const store = new RatingStore();
