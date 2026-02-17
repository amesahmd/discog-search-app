import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSearchHistory } from '../hooks/useStorage';
import { EmptyState } from '../components/EmptyState';
import { COLORS, SPACING, FONT_SIZES } from '../constants/config';
import { HistoryScreenProps } from '../navigation/types';
import { SearchHistoryItem } from '../types';

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const { history, clearHistory, removeFromHistory, loading } =
    useSearchHistory();

  /**
   * Handle search re-execution
   * Navigate back to search screen with the query
   */
  const handleSearchAgain = useCallback(
    (query: string) => {
      // Navigate to search screen
      // In a real app, you'd pass the query as a param
      // For simplicity, user will need to type it again
      // but the history shows it was searched before
      navigation.navigate('Search');
      Alert.alert('Search Again', `Search for: "${query}"`);
    },
    [navigation],
  );

  /**
   * Handle remove history item with confirmation
   */
  const handleRemove = useCallback(
    (query: string) => {
      Alert.alert(
        'Remove History',
        `Remove "${query}" from history?`,
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: async () => {
              try {
                await removeFromHistory(query);
              } catch {
                Alert.alert('Error', 'Failed to remove history item');
              }
            },
          },
        ],
        { cancelable: true },
      );
    },
    [removeFromHistory],
  );

  /**
   * Handle clear all history with confirmation
   */
  const handleClearAll = useCallback(() => {
    Alert.alert(
      'Clear History',
      'Remove all search history? This cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearHistory();
            } catch {
              Alert.alert('Error', 'Failed to clear history');
            }
          },
        },
      ],
      { cancelable: true },
    );
  }, [clearHistory]);

  /**
   * Format timestamp to readable date
   */
  const formatDate = useCallback((isoString: string): string => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {
      return 'Just now';
    } else if (diffMins < 60) {
      return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  }, []);

  /**
   * Render individual history item
   */
  const renderItem = useCallback(
    ({ item }: { item: SearchHistoryItem }) => (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => handleSearchAgain(item.query)}
        activeOpacity={0.7}>
        <View style={styles.itemContent}>
          <View style={styles.icon}>
            <MaterialIcons
              name="search"
              size={20}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.info}>
            <Text style={styles.query} numberOfLines={2}>
              {item.query}
            </Text>
            <View style={styles.metadata}>
              <Text style={styles.metadataText}>
                {item.resultCount} result{item.resultCount !== 1 ? 's' : ''}
              </Text>
              <Text style={styles.metadataText}>•</Text>
              <Text style={styles.metadataText}>
                {formatDate(item.timestamp)}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => handleRemove(item.query)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <MaterialIcons
              name="close"
              size={20}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    ),
    [handleSearchAgain, handleRemove, formatDate],
  );

  /**
   * Render empty state
   */
  if (!loading && history.length === 0) {
    return (
      <EmptyState
        title="No Search History"
        message="Your search history will appear here"
        iconName="history"
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      {history.length > 0 && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Recent Searches</Text>
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* List */}
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item, index) => `history-${item.query}-${index}`}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  clearAllText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.danger,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  itemContainer: {
    backgroundColor: COLORS.background,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemContent: {
    flexDirection: 'row',
    padding: SPACING.md,
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  info: {
    flex: 1,
  },
  query: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  metadataText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  removeButton: {
    padding: SPACING.xs,
  },
});
