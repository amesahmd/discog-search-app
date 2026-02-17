export const API_CONFIG = {
  BASE_URL: 'https://api.discogs.com',
  TIMEOUT: 10000, // 10 seconds
  RATE_LIMIT_DELAY: 1000, // 1 second between requests
  MAX_RESULTS_PER_PAGE: 20, // As per assessment requirements
} as const;

export const STORAGE_KEYS = {
  SAVED_ITEMS: '@discogs_saved_items',
  SEARCH_HISTORY: '@discogs_search_history',
  USER_PREFERENCES: '@discogs_user_preferences',
} as const;

export const DEBOUNCE_DELAY = {
  SEARCH: 300, // 300ms debounce for search input
} as const;

export const ANIMATION_DURATION = {
  SHORT: 200,
  MEDIUM: 300,
  LONG: 500,
} as const;

export const MAX_HISTORY_ITEMS = 10; // Store last 10 searches

export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  danger: '#FF3B30',
  warning: '#FF9500',
  background: '#FFFFFF',
  backgroundSecondary: '#F2F2F7',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#C6C6C8',
  placeholder: '#C7C7CD',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
} as const;

// User Agent for API requests (Discogs requires this)
export const USER_AGENT = 'DiscogsSearchApp/1.0.0';
