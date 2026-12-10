import { getDeviceId } from './deviceId';
import type { Drink, DrinkAverage, Rating, VenueAverage } from './types';

const PROJECT_ID = (import.meta.env.VITE_SUPABASE_PROJECT_ID as string | undefined)?.trim();
const BASE_URL = PROJECT_ID ? `https://${PROJECT_ID}.supabase.co` : undefined;
const PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** False when no backend is configured; the app then works purely locally. */
export const cloudEnabled = Boolean(BASE_URL && PUBLISHABLE_KEY);

type Row = Record<string, unknown>;

async function request(
  path: string,
  opts: { method?: string; query?: Record<string, string>; body?: unknown; prefer?: string } = {},
): Promise<Response> {
  if (!cloudEnabled) throw new Error('Supabase is not configured');
  const url = new URL(`${BASE_URL}/rest/v1/${path}`);
  for (const [k, v] of Object.entries(opts.query ?? {})) url.searchParams.set(k, v);

  const headers: Record<string, string> = {
    apikey: PUBLISHABLE_KEY!,
    Authorization: `Bearer ${PUBLISHABLE_KEY}`,
    Accept: 'application/json',
    // Anonymous device identifier, used by RLS policies
    'X-Client-Id': getDeviceId(),
  };
  if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
  if (opts.prefer) headers.Prefer = opts.prefer;

  const res = await fetch(url, {
    method: opts.method ?? 'GET',
    headers,
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
  });
  if (!res.ok) throw new Error(`Supabase ${opts.method ?? 'GET'} ${path} failed: ${res.status}`);
  return res;
}

async function getRows(path: string, query: Record<string, string>): Promise<Row[]> {
  const res = await request(path, { query });
  return (await res.json()) as Row[];
}

const str = (v: unknown): string | null => (typeof v === 'string' ? v : null);
const num = (v: unknown): number | null => {
  const n = typeof v === 'string' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) ? n : null;
};

function ratingPayload(r: Rating) {
  return {
    drink_name: r.drinkName,
    venue_name: r.venueName ?? null,
    item_type: r.itemType,
    milk: r.milk,
    overall: r.overall,
    cocoa_intensity: r.cocoaIntensity,
    sweet_bitter_balance: r.sweetBitterBalance,
    texture: r.texture,
    complexity: r.complexity ?? null,
    notes: r.notes ?? null,
    locale: r.locale,
    created_at: r.createdAt,
  };
}

// ---- Ratings -------------------------------------------------------------

export async function insertRating(r: Rating): Promise<void> {
  await request('ratings', {
    method: 'POST',
    body: [{ id: r.id, user_id: getDeviceId(), ...ratingPayload(r) }],
    prefer: 'return=minimal',
  });
}

export async function updateRating(r: Rating): Promise<void> {
  await request('ratings', {
    method: 'PATCH',
    query: { id: `eq.${r.id}` },
    body: ratingPayload(r),
    prefer: 'return=minimal',
  });
}

export async function deleteRating(id: string): Promise<void> {
  await request('ratings', {
    method: 'DELETE',
    query: { id: `eq.${id}` },
    prefer: 'return=minimal',
  });
}

// ---- Averages ------------------------------------------------------------

export async function fetchAverages(): Promise<DrinkAverage[]> {
  const rows = await getRows('rating_averages', { select: 'drink_name,overall_avg' });
  return rows.flatMap((row) => {
    const drinkName = str(row.drink_name);
    const overallAvg = num(row.overall_avg);
    return drinkName && overallAvg != null ? [{ drinkName, overallAvg }] : [];
  });
}

export async function fetchVenueAverages(): Promise<VenueAverage[]> {
  const rows = await getRows('rating_averages_by_venue', {
    select: 'drink_name,venue_name,overall_avg',
  });
  return rows.flatMap((row) => {
    const drinkName = str(row.drink_name);
    const overallAvg = num(row.overall_avg);
    return drinkName && overallAvg != null
      ? [{ drinkName, venueName: str(row.venue_name), overallAvg }]
      : [];
  });
}

// ---- Drinks --------------------------------------------------------------

export async function fetchDrinks(): Promise<Drink[]> {
  const rows = await getRows('drinks', {
    select: 'id,name,percent,description_en,description_fr,venue_name',
    order: 'name.asc',
  });
  return rows.flatMap((row) => {
    const name = str(row.name);
    if (!name) return [];
    return [
      {
        id: str(row.id) ?? undefined,
        name,
        percent: num(row.percent),
        descriptionEn: str(row.description_en),
        descriptionFr: str(row.description_fr),
        venueName: str(row.venue_name),
      },
    ];
  });
}

export async function insertDrink(d: Drink): Promise<void> {
  await request('drinks', {
    method: 'POST',
    body: [
      {
        name: d.name,
        percent: d.percent ?? null,
        description_en: d.descriptionEn ?? null,
        description_fr: d.descriptionFr ?? null,
        venue_name: d.venueName ?? null,
      },
    ],
    prefer: 'return=minimal',
  });
}
