import React, { useState, useCallback, useMemo, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { SearchBar } from '../components/SearchBar';
import { SearchResultItem } from '../components/SearchResultItem';
import { RandomItemModal } from '../components/RandomItemModal';
import { EmptyState } from '../components/EmptyState';
import { useDiscogsSearch } from '../hooks/useDiscogs';
import { useDebounce } from '../hooks/useDebounce';
import { useSavedItems, useSearchHistory } from '../hooks/useStorage';
import { SearchResult } from '../types';
import { COLORS, SPACING, FONT_SIZES, DEBOUNCE_DELAY } from '../constants/config';
import { SearchScreenProps } from '../navigation/types';

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [randomItem, setRandomItem] = useState<SearchResult | null>(null);
  const [showRandomModal, setShowRandomModal] = useState(false);

  // Debounce search query to reduce API calls
  const debouncedQuery = useDebounce(searchQuery, DEBOUNCE_DELAY.SEARCH);

  // Data fetching
  const { data, isLoading, error, refetch } = useDiscogsSearch(
    debouncedQuery,
    debouncedQuery.length > 0,
  );

  // Storage hooks
  const { savedItems, toggleSave, isSaved, refresh: refreshSavedItems } = useSavedItems();
  const { addToHistory } = useSearchHistory();

  // Track if this is the first mount to avoid refreshing on initial load
  const isFirstMount = useRef(true);

  // Refresh saved items when screen comes into focus (but not on initial mount)
  // This ensures the count updates when returning from DetailScreen
  useFocusEffect(
    useCallback(() => {
      if (isFirstMount.current) {
        isFirstMount.current = false;
        return;
      }
      refreshSavedItems();
    }, [refreshSavedItems])
  );

  // Add successful search to history
  React.useEffect(() => {
    if (data?.results && data.results.length > 0 && debouncedQuery) {
      addToHistory(debouncedQuery, data.results.length);
    }
  }, [data, debouncedQuery, addToHistory]);

  /**
   * Handle search input change
   */
  const handleSearchChange = useCallback((text: string) => {
    setSearchQuery(text);
  }, []);

  /**
   * Clear search input
   */
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  /**
   * Navigate to detail screen
   */
  const handleItemPress = useCallback(
    (id: number, type: SearchResult['type']) => {
      navigation.navigate('Detail', { id, type });
    },
    [navigation],
  );

  /**
   * Show random item from search results
   */
  const handleShowRandom = useCallback(() => {
    if (data?.results && data.results.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.results.length);
      setRandomItem(data.results[randomIndex]);
      setShowRandomModal(true);
    }
  }, [data]);

  /**
   * Close random item modal
   */
  const handleCloseModal = useCallback(() => {
    setShowRandomModal(false);
    setRandomItem(null);
  }, []);

  /**
   * Handle save/unsave item
   */
  const handleToggleSave = useCallback(
    async (item: SearchResult) => {
      try {
        await toggleSave(item);
      } catch (err) {
        console.error('Error toggling save:', err);
      }
    },
    [toggleSave],
  );

  /**
   * Determine if search results should be shown
   */
  const showResults = useMemo(() => {
    return debouncedQuery.length > 0 && !isLoading;
  }, [debouncedQuery, isLoading]);

  /**
   * Render individual search result item
   */
  const renderItem = useCallback(
    ({ item }: { item: SearchResult }) => (
      <SearchResultItem
        item={item}
        onPress={handleItemPress}
        onSave={handleToggleSave}
        isSaved={isSaved(item.id)}
      />
    ),
    [handleItemPress, handleToggleSave, isSaved],
  );

  /**
   * Render header with navigation buttons and random button
   */
  const ListHeaderComponent = useMemo(() => {
    if (!showResults || !data?.results?.length) {
      return null;
    }

    return (
      <View style={styles.headerContainer}>
        <Text style={styles.resultCount}>
          {data.pagination.items} result{data.pagination.items !== 1 ? 's' : ''}
        </Text>
        <TouchableOpacity
          style={styles.randomButton}
          onPress={handleShowRandom}>
          <MaterialIcons
            name="casino"
            size={18}
            color={COLORS.background}
            style={styles.randomIcon}
          />
          <Text style={styles.randomButtonText}>Random</Text>
        </TouchableOpacity>
      </View>
    );
  }, [showResults, data, handleShowRandom]);

  /**
   * Render empty state
   */
  const renderEmptyComponent = () => {
    if (isLoading) {
      return null;
    }

    if (error) {
      return (
        <EmptyState
          title="Oops!"
          message="Something went wrong. Please try again."
          iconName="error-outline"
        />
      );
    }

    if (searchQuery && debouncedQuery && !data?.results?.length) {
      return (
        <EmptyState
          title="No Results"
          message={`No results found for "${debouncedQuery}"`}
          iconName="search-off"
        />
      );
    }

    return (
      <EmptyState
        title="Search Discogs"
        message="Search for music releases, artists, labels, and more"
        iconName="music-note"
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* Header Navigation */}
      <View style={styles.navHeader}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('SavedItems')}>
          <MaterialIcons
            name="star"
            size={16}
            color={COLORS.background}
            style={styles.navIcon}
          />
          <Text style={styles.navButtonText}>
            Saved ({savedItems.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('History')}>
          <MaterialIcons
            name="history"
            size={16}
            color={COLORS.background}
            style={styles.navIcon}
          />
          <Text style={styles.navButtonText}>History</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChangeText={handleSearchChange}
        onClear={handleClearSearch}
      />

      {/* Loading Indicator */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Searching...</Text>
        </View>
      )}

      {/* Results List */}
      <FlatList
        data={showResults ? data?.results : []}
        renderItem={renderItem}
        keyExtractor={item => `${item.type}-${item.id}`}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={() => refetch()}
            tintColor={COLORS.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Random Item Modal */}
      <RandomItemModal
        visible={showRandomModal}
        item={randomItem}
        onClose={handleCloseModal}
        onViewDetails={handleItemPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  navHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.background,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    gap: SPACING.xs,
  },
  navIcon: {
    marginRight: SPACING.xs,
  },
  navButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  loadingContainer: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: SPACING.xl,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  resultCount: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  randomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    gap: SPACING.xs,
  },
  randomIcon: {
    marginRight: SPACING.xs,
  },
  randomButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
});
