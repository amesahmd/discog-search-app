
import React from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, FONT_SIZES } from '../constants/config';
import { RandomItemModalProps } from '../types';

export const RandomItemModal: React.FC<RandomItemModalProps> = ({
  visible,
  item,
  onClose,
  onViewDetails,
}) => {
  if (!item) {
    return null;
  }

  const imageUri = item.cover_image || item.thumb;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Random Pick!</Text>
              <TouchableOpacity
                onPress={onClose}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <MaterialIcons
                  name="close"
                  size={24}
                  color={COLORS.text}
                />
              </TouchableOpacity>
            </View>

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

            {/* Content */}
            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>

              {item.year && (
                <View style={styles.row}>
                  <Text style={styles.label}>Year:</Text>
                  <Text style={styles.value}>{item.year}</Text>
                </View>
              )}

              {item.format && item.format.length > 0 && (
                <View style={styles.row}>
                  <Text style={styles.label}>Format:</Text>
                  <Text style={styles.value}>{item.format.join(', ')}</Text>
                </View>
              )}

              {item.genre && item.genre.length > 0 && (
                <View style={styles.row}>
                  <Text style={styles.label}>Genre:</Text>
                  <Text style={styles.value}>{item.genre.join(', ')}</Text>
                </View>
              )}

              {item.style && item.style.length > 0 && (
                <View style={styles.row}>
                  <Text style={styles.label}>Style:</Text>
                  <Text style={styles.value}>{item.style.join(', ')}</Text>
                </View>
              )}

              {item.country && (
                <View style={styles.row}>
                  <Text style={styles.label}>Country:</Text>
                  <Text style={styles.value}>{item.country}</Text>
                </View>
              )}

              <View style={styles.typeContainer}>
                <Text style={styles.typeText}>
                  {item.type.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.button, styles.detailsButton]}
                onPress={() => {
                  onViewDetails(item.id, item.type);
                  onClose();
                }}>
                <Text style={styles.detailsButtonText}>View Full Details</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.closeActionButton]}
                onPress={onClose}>
                <Text style={styles.closeActionButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    maxHeight: '80%',
    backgroundColor: COLORS.background,
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.primary,
  },
  headerTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.background,
  },
  closeButton: {
    fontSize: 28,
    color: COLORS.background,
    fontWeight: '300',
  },
  image: {
    width: '100%',
    height: 250,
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
  content: {
    padding: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SPACING.xs,
  },
  value: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    flex: 1,
  },
  typeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 6,
    marginTop: SPACING.sm,
  },
  typeText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.background,
    fontWeight: '600',
  },
  actions: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  button: {
    paddingVertical: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  detailsButton: {
    backgroundColor: COLORS.primary,
  },
  detailsButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.background,
  },
  closeActionButton: {
    backgroundColor: COLORS.backgroundSecondary,
  },
  closeActionButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
});
