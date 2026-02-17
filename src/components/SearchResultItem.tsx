import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../constants/config';
import { SearchResultItemProps } from '../types';

export const SearchResultItem: React.FC<SearchResultItemProps> = ({
  item,
  onPress,
  onSave,
  isSaved = false,
}) => {

  const imageUri = item.thumb || item.cover_image;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(item.id, item.type)}
      activeOpacity={0.7}>
      <View style={styles.content}>
        {/* Album/Release Image */}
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

        {/* Release Information */}
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>

          {item.year && (
            <Text style={styles.metadata}>
              Year: {item.year}
            </Text>
          )}

          {item.format && item.format.length > 0 && (
            <Text style={styles.metadata} numberOfLines={1}>
              Format: {item.format.join(', ')}
            </Text>
          )}

          {item.genre && item.genre.length > 0 && (
            <Text style={styles.metadata} numberOfLines={1}>
              Genre: {item.genre.join(', ')}
            </Text>
          )}

          <View style={styles.typeContainer}>
            <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
          </View>
        </View>

        {/* Save Button */}
        {onSave && (
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => onSave(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={styles.saveIcon}>{isSaved ? '★' : '☆'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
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
  content: {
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
  saveButton: {
    padding: SPACING.xs,
    justifyContent: 'flex-start',
  },
  saveIcon: {
    fontSize: 24,
    color: COLORS.warning,
  },
});
