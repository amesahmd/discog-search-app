import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSavedItems } from '../hooks/useStorage';
import { EmptyState } from '../components/EmptyState';
import { COLORS, SPACING, FONT_SIZES } from '../constants/config';
import { SavedItemsScreenProps } from '../navigation/types';
import { SavedItem } from '../types';

export const SavedItemsScreen: React.FC<SavedItemsScreenProps> = ({
  navigation,
}) => {
  const { savedItems, removeItem, clearAll, loading } = useSavedItems();

  /**
   * Navigate to detail screen
   */
  const handleItemPress = useCallback(
    (id: number, type: SavedItem['type']) => {
      navigation.navigate('Detail', { id, type });
    },
    [navigation],
  );

  /**
   * Handle remove item with confirmation
   */
  const handleRemove = useCallback(
    (id: number, title: string) => {
      Alert.alert(
        'Remove Item',
        `Remove "${title}" from saved items?`,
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
                await removeItem(id);
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              } catch (error: any) {
                Alert.alert('Error', 'Failed to remove item');
              }
            },
          },
        ],
        { cancelable: true },
      );
    },
    [removeItem],
  );

  /**
   * Handle clear all with confirmation
   */
  const handleClearAll = useCallback(() => {
    Alert.alert(
      'Clear All',
      'Remove all saved items? This cannot be undone.',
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
              await clearAll();
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (error) {
              Alert.alert('Error', 'Failed to clear items');
            }
          },
        },
      ],
      { cancelable: true },
    );
  }, [clearAll]);

  /**
   * Render individual saved item
   */
  const renderItem = useCallback(
    ({ item }: { item: SavedItem }) => {
      const imageUri = item.thumb;

      return (
        <TouchableOpacity
          style={styles.itemContainer}
          onPress={() => handleItemPress(item.id, item.type)}
          activeOpacity={0.7}>
          <View style={styles.itemContent}>
            {/* Image */}
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.image}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.image, styles.placeholderImage]}>
                <Text style={styles.placeholderText}>No Image</Text>
              </View>
            )}

            {/* Info */}
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              {item.artists && (
                <Text style={styles.metadata} numberOfLines={1}>
                  {item.artists}
                </Text>
              )}
              {item.year && (
                <Text style={styles.metadata}>Year: {item.year}</Text>
              )}
              <View style={styles.typeContainer}>
                <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
              </View>
            </View>

            {/* Remove Button */}
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => handleRemove(item.id, item.title)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <MaterialIcons
                name="close"
                size={20}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      );
    },
    [handleItemPress, handleRemove],
  );

  /**
   * Render empty state
   */
  if (!loading && savedItems.length === 0) {
    return (
      <EmptyState
        title="No Saved Items"
        message="Save items from search results to access them here"
        iconName="star-outline"
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      {savedItems.length > 0 && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            {savedItems.length} Saved Item{savedItems.length !== 1 ? 's' : ''}
          </Text>
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* List */}
      <FlatList
        data={savedItems}
        renderItem={renderItem}
        keyExtractor={item => `saved-${item.id}`}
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
    padding: SPACING.sm,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 4,
    backgroundColor: COLORS.backgroundSecondary,
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  info: {
    flex: 1,
    marginLeft: SPACING.sm,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  metadata: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  typeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: SPACING.xs,
  },
  typeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.background,
    fontWeight: '600',
  },
  removeButton: {
    padding: SPACING.xs,
    justifyContent: 'flex-start',
  },
});
