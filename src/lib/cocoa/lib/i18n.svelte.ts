import type { ItemType, MilkType } from './types';

export type Lang = 'en' | 'fr';
export const LANGS: Lang[] = ['en', 'fr'];

const en = {
  'app.title': 'ChocoCritique',
  'app.tagline': 'Rate your hot chocolates',

  'tab.myRatings': 'My Ratings',
  'tab.averages': 'Averages',
  'tab.support': 'Support',
  'tab.settings': 'Settings',
  'tab.venues': 'Venues',
  'tab.compare': 'Compare',

  'milk.cow': 'Cow milk',
  'milk.lactosefree': 'Cow milk (lactose-free)',
  'milk.oat': 'Oat',
  'milk.soy': 'Soy',
  'milk.water': 'Water',

  'item.hotchocolate': 'Hot chocolate',
  'item.pastry': 'Pain au chocolat',

  'form.title': 'New Rating',
  'form.title.edit': 'Edit Rating',
  'form.drinkName': 'Drink',
  'form.selectDrink': 'Select drink',
  'form.addNewDrink': 'Add new…',
  'form.customDrinkName': 'Custom drink name',
  'form.itemType': 'Item',
  'form.venue': 'Venue',
  'form.milk': 'Milk',
  'form.ratings': 'Ratings',
  'form.overall': 'Overall enjoyment',
  'form.intensity': 'Cocoa intensity',
  'form.balance': 'Sugar / bitterness balance',
  'form.texture': 'Texture & creaminess',
  'form.complexity.toggle': 'Add aroma complexity',
  'form.complexity': 'Aroma complexity',
  'form.notes': 'Notes',

  'action.cancel': 'Cancel',
  'action.save': 'Save',
  'action.edit': 'Edit',
  'action.delete': 'Delete',
  'action.back': 'Back',
  'action.refresh': 'Refresh',
  'action.add': 'New rating',

  'ratings.empty': 'No ratings yet. Add your first one!',
  'ratings.storedLocally': 'Your ratings are saved in this browser.',

  'delete.confirm.title': 'Delete rating?',
  'delete.confirm.message': 'This action cannot be undone.',
  'delete.confirm.delete': 'Delete',

  'support.title': 'Buy the developer a hot cocoa',
  'support.subtitle': 'If you enjoy this site, a small tip keeps it warm and growing.',
  'support.buy_cocoa_button': 'Buy a hot cocoa',
  'support.buy_pain_button': 'Buy a pain au chocolat',

  'settings.language': 'Language',
  'settings.identity': 'Your device ID',
  'settings.copy': 'Copy',
  'settings.copied': 'Copied',
  'settings.share': 'Share',
  'settings.identity.help':
    'Use this ID to migrate your data to a new browser or device. Paste the old ID below to replace this one.',
  'settings.paste_id_placeholder': 'Paste previous device ID (UUID)',
  'settings.replace_id': 'Replace current ID',
  'settings.invalid_uuid': 'Invalid UUID',
  'settings.replace_confirm_title': 'Replace device ID?',
  'settings.replace_confirm_msg':
    'Future uploads and edits will use the new ID. This may affect which ratings you can edit/delete.',
  'settings.replace_confirm_yes': 'Replace',
  'settings.replace_failed': 'Could not store ID.',
  'settings.replaced': 'Device ID replaced.',

  'compare.global': 'Global averages',
  'compare.byVenue': 'Averages by venue',
  'compare.noData': 'No data yet. Add a rating, then refresh.',

  'venues.new_rating': 'New rating',
  'venues.no_drinks': 'No drinks listed for this venue yet.',
  'venues.empty': 'No venues yet.',

  'status.loading': 'Loading…',
  'status.loadError': 'Could not load data. Check your connection and try again.',
} as const;

export type Key = keyof typeof en;

const fr: Record<Key, string> = {
  'app.title': 'ChocoCritique',
  'app.tagline': 'Notez vos chocolats chauds',

  'tab.myRatings': 'Mes notes',
  'tab.averages': 'Moyennes',
  'tab.support': 'Soutien',
  'tab.settings': 'Réglages',
  'tab.venues': 'Établissements',
  'tab.compare': 'Comparer',

  'milk.cow': 'Lait de vache',
  'milk.lactosefree': 'Lait de vache (sans lactose)',
  'milk.oat': 'Avoine',
  'milk.soy': 'Soja',
  'milk.water': 'Eau',

  'item.hotchocolate': 'Chocolat chaud',
  'item.pastry': 'Pain au chocolat',

  'form.title': 'Nouvelle évaluation',
  'form.title.edit': 'Modifier l’évaluation',
  'form.drinkName': 'Chocolat chaud',
  'form.selectDrink': 'Sélectionner',
  'form.addNewDrink': 'Ajouter nouveau…',
  'form.customDrinkName': 'Nom personnalisé',
  'form.itemType': 'Produit',
  'form.venue': 'Établissement',
  'form.milk': 'Lait',
  'form.ratings': 'Évaluations',
  'form.overall': 'Goût global',
  'form.intensity': 'Intensité du cacao',
  'form.balance': 'Équilibre sucre / amertume',
  'form.texture': 'Texture & onctuosité',
  'form.complexity.toggle': 'Ajouter la complexité des arômes',
  'form.complexity': 'Complexité des arômes',
  'form.notes': 'Notes',

  'action.cancel': 'Annuler',
  'action.save': 'Enregistrer',
  'action.edit': 'Modifier',
  'action.delete': 'Supprimer',
  'action.back': 'Retour',
  'action.refresh': 'Actualiser',
  'action.add': 'Nouvelle évaluation',

  'ratings.empty': 'Aucune évaluation pour l’instant. Ajoutez la première !',
  'ratings.storedLocally': 'Vos évaluations sont enregistrées dans ce navigateur.',

  'delete.confirm.title': 'Supprimer l’évaluation ?',
  'delete.confirm.message': 'Cette action est irréversible.',
  'delete.confirm.delete': 'Supprimer',

  'support.title': 'Offrir un chocolat chaud à la développeuse',
  'support.subtitle': 'Si le site vous plaît, un petit pourboire aide à le faire grandir.',
  'support.buy_cocoa_button': 'Offrir un chocolat chaud',
  'support.buy_pain_button': 'Offrir un pain au chocolat',

  'settings.language': 'Langue',
  'settings.identity': 'Votre identifiant d’appareil',
  'settings.copy': 'Copier',
  'settings.copied': 'Copié',
  'settings.share': 'Partager',
  'settings.identity.help':
    'Utilisez cet identifiant pour migrer vos données vers un nouveau navigateur ou appareil. Collez l’ancien identifiant ci-dessous pour remplacer celui-ci.',
  'settings.paste_id_placeholder': 'Coller l’ancien identifiant (UUID)',
  'settings.replace_id': 'Remplacer l’identifiant actuel',
  'settings.invalid_uuid': 'UUID invalide',
  'settings.replace_confirm_title': 'Remplacer l’identifiant ?',
  'settings.replace_confirm_msg':
    'Les prochains envois et modifications utiliseront le nouvel identifiant. Cela peut changer les évaluations que vous pouvez modifier ou supprimer.',
  'settings.replace_confirm_yes': 'Remplacer',
  'settings.replace_failed': 'Impossible d’enregistrer l’identifiant.',
  'settings.replaced': 'Identifiant remplacé.',

  'compare.global': 'Moyennes globales',
  'compare.byVenue': 'Moyennes par établissement',
  'compare.noData': 'Pas encore de données. Ajoutez une évaluation, puis actualisez.',

  'venues.new_rating': 'Nouvelle évaluation',
  'venues.no_drinks': 'Aucune boisson pour cet établissement pour l’instant.',
  'venues.empty': 'Aucun établissement pour l’instant.',

  'status.loading': 'Chargement…',
  'status.loadError': 'Impossible de charger les données. Vérifiez votre connexion et réessayez.',
};

const dict: Record<Lang, Record<Key, string>> = { en, fr };

const LANG_KEY = 'choco.lang';

function detect(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    /* ignore */
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('fr')
    ? 'fr'
    : 'en';
}

export const i18n = $state<{ lang: Lang }>({ lang: detect() });

if (typeof document !== 'undefined') document.documentElement.lang = i18n.lang;

export function setLang(lang: Lang) {
  i18n.lang = lang;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* ignore */
  }
}

/** Reactive: reads `i18n.lang`, so calling it in a template re-renders on language change. */
export function t(key: Key): string {
  return dict[i18n.lang][key];
}

const MILK_KEYS: Record<MilkType, Key> = {
  vache: 'milk.cow',
  vacheSansLactose: 'milk.lactosefree',
  avoine: 'milk.oat',
  soja: 'milk.soy',
  eau: 'milk.water',
};

const ITEM_KEYS: Record<ItemType, Key> = {
  hotChocolate: 'item.hotchocolate',
  pastry: 'item.pastry',
};

export const milkLabel = (m: MilkType) => t(MILK_KEYS[m]);
export const itemLabel = (i: ItemType) => t(ITEM_KEYS[i]);
