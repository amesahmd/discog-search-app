import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useReleaseDetails } from '../hooks/useDiscogs';
import { useSavedItems } from '../hooks/useStorage';
import { COLORS, SPACING, FONT_SIZES } from '../constants/config';
import { DetailScreenProps } from '../navigation/types';
import { EmptyState } from '../components/EmptyState';

export const DetailScreen: React.FC<DetailScreenProps> = ({ route }) => {
  const { id, type } = route.params;

  // Fetch release details
  const { data, isLoading, error } = useReleaseDetails(id, type);


  // Storage hook
  const { isSaved, toggleSave } = useSavedItems();

  /**
   * Handle save/unsave
   */
  const handleToggleSave = useCallback(() => {
    if (data) {
      toggleSave({
        id: data.id,
        title: data.title,
        type,
        thumb: data.thumb || '',
        cover_image: data.images?.[0]?.uri || '',
        year: String(data.year),
        label: data.artists.map((a: any) => a.name),
        resource_url: data.resource_url,
        uri: data.uri,
      });
    }
  }, [data, toggleSave, type]);

  /**
   * Render loading state
   */
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading details...</Text>
      </View>
    );
  }

  /**
   * Render error state
   */
  if (error) {
    return (
      <EmptyState
        title="Error"
        message="Failed to load release details. Please try again."
        iconName="error-outline"
      />
    );
  }

  /**
   * Render no data state
   */
  if (!data) {
    return (
      <EmptyState
        title="Not Found"
        message="Release details not found."
        iconName="search-off"
      />
    );
  }

  const imageUri = data.images?.[0]?.uri || data.thumb;
  const saved = isSaved(data.id);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Image */}
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.image, styles.placeholderImage]}>
          <Text style={styles.placeholderText}>No Image Available</Text>
        </View>
      )}

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleToggleSave}>
        <Text style={styles.saveIcon}>{saved ? '★' : '☆'}</Text>
        <Text style={styles.saveText}>{saved ? 'Saved' : 'Save'}</Text>
      </TouchableOpacity>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>{data.title}</Text>

        {/* Artists */}
        {data.artists && data.artists.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Artists</Text>
            {data.artists.map((artist: any, index: number) => (
              <Text key={index} style={styles.artist}>
                {artist.name}
                {artist.role && ` (${artist.role})`}
              </Text>
            ))}
          </View>
        )}

        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Information</Text>

          {data.year && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Year:</Text>
              <Text style={styles.value}>{data.year}</Text>
            </View>
          )}

          {data.released && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Released:</Text>
              <Text style={styles.value}>{data.released}</Text>
            </View>
          )}

          {data.country && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Country:</Text>
              <Text style={styles.value}>{data.country}</Text>
            </View>
          )}

          {data.formats && data.formats.length > 0 && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Format:</Text>
              <Text style={styles.value}>
                {data.formats.map((f: any) => f.name).join(', ')}
              </Text>
            </View>
          )}

          {data.genres && data.genres.length > 0 && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Genres:</Text>
              <Text style={styles.value}>{data.genres.join(', ')}</Text>
            </View>
          )}

          {data.styles && data.styles.length > 0 && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Styles:</Text>
              <Text style={styles.value}>{data.styles.join(', ')}</Text>
            </View>
          )}
        </View>

        {/* Labels */}
        {data.labels && data.labels.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Labels</Text>
            {data.labels.map((label: any, index: number) => (
              <View key={index} style={styles.labelRow}>
                <Text style={styles.labelName}>{label.name}</Text>
                {label.catno && (
                  <Text style={styles.catno}>{label.catno}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Tracklist */}
        {data.tracklist && data.tracklist.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tracklist</Text>
            {data.tracklist.map((track: any, index: number) => (
              <View key={index} style={styles.trackRow}>
                <Text style={styles.trackPosition}>{track.position}</Text>
                <View style={styles.trackInfo}>
                  <Text style={styles.trackTitle}>{track.title}</Text>
                  {track.duration && (
                    <Text style={styles.trackDuration}>{track.duration}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Notes */}
        {data.notes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.notes}>{data.notes}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: COLORS.backgroundSecondary,
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  saveButton: {
    position: 'absolute',
    top: 250,
    right: SPACING.md,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  saveIcon: {
    fontSize: 24,
    color: COLORS.warning,
    marginRight: SPACING.xs,
  },
  saveText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  content: {
    padding: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  artist: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: SPACING.xs,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SPACING.xs,
    minWidth: 80,
  },
  value: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    flex: 1,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
    paddingVertical: SPACING.xs,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  labelName: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    flex: 1,
  },
  catno: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  trackRow: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  trackPosition: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    width: 40,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    marginBottom: 2,
  },
  trackDuration: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  notes: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
});
