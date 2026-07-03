// Global constants for the DeskVerse application

export const APP_NAME = 'DeskVerse';
export const APP_DESCRIPTION = 'Discover and shop premium curated desk setups';

export const ROUTES = {
  DISCOVER: '/',
  TRENDING: '/trending',
  COLLECTIONS: '/collections',
  SHOP: '/shop',
  SAVED: '/saved',
  FOLLOWING: '/following',
  SETUP_DETAIL: '/setup/:id',
  CREATOR_PROFILE: '/profile/:creator',
  UPLOAD: '/upload',
  BUNDLE: '/bundle',
  SETTINGS: '/settings',
} as const;

export const CATEGORIES = [
  'All Gear',
  'Keyboard',
  'Mouse',
  'Monitor',
  'Lighting',
  'Audio',
  'Accessories',
  'Furniture',
] as const;

export const STYLE_FILTERS = [
  'All Styles',
  'Minimalist Wood',
  'Warm Minimalist',
  'Monochrome Minimalist',
  'Cozy Wood',
  'High-Performance RGB',
] as const;
