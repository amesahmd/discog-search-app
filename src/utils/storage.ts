import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Generic storage utility with type safety
 */
export class Storage {
  /**
   * Save data to AsyncStorage
   * @param key - Storage key
   * @param value - Value to store (will be JSON stringified)
   */
  static async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error saving to storage (${key}):`, error);
      throw new Error(`Failed to save ${key}`);
    }
  }

  /**
   * Get data from AsyncStorage
   * @param key - Storage key
   * @returns Parsed value or null if not found
   */
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error reading from storage (${key}):`, error);
      return null;
    }
  }

  /**
   * Remove item from AsyncStorage
   * @param key - Storage key
   */
  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from storage (${key}):`, error);
      throw new Error(`Failed to remove ${key}`);
    }
  }

  /**
   * Clear all data from AsyncStorage
   * Use with caution!
   */
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw new Error('Failed to clear storage');
    }
  }

  /**
   * Get all keys from AsyncStorage
   * @returns Array of keys
   */
  static async getAllKeys(): Promise<string[]> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return [...keys];
    } catch (error) {
      console.error('Error getting keys:', error);
      return [];
    }
  }

  /**
   * Get multiple items from AsyncStorage
   * @param keys - Array of keys to retrieve
   * @returns Object with key-value pairs
   */
  static async multiGet<T>(
    keys: string[],
  ): Promise<Record<string, T | null>> {
    try {
      const results = await AsyncStorage.multiGet(keys);
      const parsed: Record<string, T | null> = {};

      results.forEach(([key, value]) => {
        parsed[key] = value ? JSON.parse(value) : null;
      });

      return parsed;
    } catch (error) {
      console.error('Error getting multiple items:', error);
      return {};
    }
  }
}

/**
 * Helper function to merge arrays without duplicates
 * Useful for managing lists like search history
 */
export const mergeArrays = <T extends { id?: number; query?: string }>(
  existing: T[],
  newItem: T,
  maxLength: number = 10,
): T[] => {
  // Remove duplicate if exists (based on id or query)
  const filtered = existing.filter(item => {
    if ('id' in item && 'id' in newItem) {
      return item.id !== newItem.id;
    }
    if ('query' in item && 'query' in newItem) {
      return item.query !== newItem.query;
    }
    return true;
  });

  // Add new item to beginning
  const updated = [newItem, ...filtered];

  // Limit to max length
  return updated.slice(0, maxLength);
};
