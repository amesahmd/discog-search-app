// ============================================================================
// Discogs API Response Types
// ============================================================================

export interface DiscogsSearchResponse {
  pagination: Pagination;
  results: SearchResult[];
}

export interface Pagination {
  page: number;
  pages: number;
  per_page: number;
  items: number;
  urls: {
    last?: string;
    next?: string;
  };
}

export interface SearchResult {
  id: number;
  type: 'release' | 'master' | 'artist' | 'label';
  title: string;
  thumb: string;
  cover_image: string;
  resource_url: string;
  uri: string;
  master_id?: number;
  master_url?: string;
  year?: string;
  format?: string[];
  label?: string[];
  genre?: string[];
  style?: string[];
  country?: string;
  barcode?: string[];
  catno?: string;
}

export interface ReleaseDetails {
  id: number;
  title: string;
  artists: Artist[];
  labels: Label[];
  formats: Format[];
  genres: string[];
  styles: string[];
  year: number;
  released: string;
  country: string;
  notes?: string;
  tracklist: Track[];
  images?: Image[];
  thumb?: string;
  uri: string;
  resource_url: string;
  videos?: Video[];
  data_quality: string;
}

export interface Artist {
  name: string;
  anv?: string;
  join?: string;
  role?: string;
  tracks?: string;
  id: number;
  resource_url: string;
}

export interface Label {
  name: string;
  catno: string;
  entity_type: string;
  id: number;
  resource_url: string;
}

export interface Format {
  name: string;
  qty: string;
  descriptions?: string[];
  text?: string;
}

export interface Track {
  position: string;
  type_: string;
  title: string;
  duration: string;
  extraartists?: Artist[];
}

export interface Image {
  type: 'primary' | 'secondary';
  uri: string;
  resource_url: string;
  uri150: string;
  width: number;
  height: number;
}

export interface Video {
  uri: string;
  title: string;
  description: string;
  duration: number;
  embed: boolean;
}

// ============================================================================
// Local Storage Types
// ============================================================================

export interface SavedItem {
  id: number;
  title: string;
  artists: string;
  year?: string;
  thumb: string;
  savedAt: string; // ISO date string
  type: SearchResult['type'];
}

export interface SearchHistoryItem {
  query: string;
  timestamp: string; // ISO date string
  resultCount: number;
}

// ============================================================================
// Navigation Types
// ============================================================================

export type RootStackParamList = {
  Search: undefined;
  Detail: {
    id: number;
    type: SearchResult['type'];
  };
  SavedItems: undefined;
  History: undefined;
};

// ============================================================================
// Component Props Types
// ============================================================================

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  placeholder?: string;
}

export interface SearchResultItemProps {
  item: SearchResult;
  onPress: (id: number, type: SearchResult['type']) => void;
  onSave?: (item: SearchResult) => void;
  isSaved?: boolean;
}

export interface RandomItemModalProps {
  visible: boolean;
  item: SearchResult | null;
  onClose: () => void;
  onViewDetails: (id: number, type: SearchResult['type']) => void;
}

export interface EmptyStateProps {
  title: string;
  message: string;
  iconName?: string; // MaterialIcons icon name
}

// ============================================================================
// Hook Return Types
// ============================================================================

export interface UseStorageReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  save: (value: T) => Promise<void>;
  remove: () => Promise<void>;
  refresh: () => Promise<void>;
}

// ============================================================================
// Utility Types
// ============================================================================

export type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
