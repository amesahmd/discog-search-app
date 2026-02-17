import { useState, useEffect, useCallback } from 'react';
import { Storage, mergeArrays } from '../utils/storage';
import { STORAGE_KEYS, MAX_HISTORY_ITEMS } from '../constants/config';
import { SavedItem, SearchHistoryItem, SearchResult } from '../types';

/**
 * Hook to manage saved items
 * Provides CRUD operations for saved releases
 */
export const useSavedItems = () => {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSavedItems = useCallback(async () => {
    try {
      const items = await Storage.getItem<SavedItem[]>(STORAGE_KEYS.SAVED_ITEMS);
      setSavedItems(items || []);
    } catch (error) {
      console.error('Error loading saved items:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load saved items on mount
  useEffect(() => {
    loadSavedItems();
  }, [loadSavedItems]);

  /**
   * Save an item to favorites
   */
  const saveItem = useCallback(
    async (item: SearchResult) => {
      try {
        const savedItem: SavedItem = {
          id: item.id,
          title: item.title,
          artists: Array.isArray(item.label) ? item.label.join(', ') : 'Unknown',
          year: item.year,
          thumb: item.thumb || item.cover_image,
          savedAt: new Date().toISOString(),
          type: item.type,
        };

        const updated = mergeArrays(savedItems, savedItem, 100);
        await Storage.setItem(STORAGE_KEYS.SAVED_ITEMS, updated);
        setSavedItems(updated);
      } catch (error) {
        console.error('Error saving item:', error);
        throw error;
      }
    },
    [savedItems],
  );

  /**
   * Remove an item from favorites
   */
  const removeItem = useCallback(
    async (id: number) => {
      try {
        const updated = savedItems.filter(item => item.id !== id);
        await Storage.setItem(STORAGE_KEYS.SAVED_ITEMS, updated);
        setSavedItems(updated);
      } catch (error) {
        console.error('Error removing item:', error);
        throw error;
      }
    },
    [savedItems],
  );

  /**
   * Check if an item is saved
   */
  const isSaved = useCallback(
    (id: number): boolean => {
      return savedItems.some(item => item.id === id);
    },
    [savedItems],
  );

  /**
   * Toggle save status of an item
   */
  const toggleSave = useCallback(
    async (item: SearchResult) => {
      if (isSaved(item.id)) {
        await removeItem(item.id);
      } else {
        await saveItem(item);
      }
    },
    [isSaved, removeItem, saveItem],
  );

  /**
   * Clear all saved items
   */
  const clearAll = useCallback(async () => {
    try {
      await Storage.removeItem(STORAGE_KEYS.SAVED_ITEMS);
      setSavedItems([]);
    } catch (error) {
      console.error('Error clearing saved items:', error);
      throw error;
    }
  }, []);

  return {
    savedItems,
    loading,
    saveItem,
    removeItem,
    isSaved,
    toggleSave,
    clearAll,
    refresh: loadSavedItems,
  };
};

/**
 * Hook to manage search history
 * Tracks recent searches with timestamps
 */
export const useSearchHistory = () => {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const items =
        await Storage.getItem<SearchHistoryItem[]>(STORAGE_KEYS.SEARCH_HISTORY);
      setHistory(items || []);
    } catch (error) {
      console.error('Error loading search history:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Add a search to history
   */
  const addToHistory = useCallback(
    async (query: string, resultCount: number) => {
      try {
        const historyItem: SearchHistoryItem = {
          query,
          timestamp: new Date().toISOString(),
          resultCount,
        };

        const updated = mergeArrays(history, historyItem, MAX_HISTORY_ITEMS);
        await Storage.setItem(STORAGE_KEYS.SEARCH_HISTORY, updated);
        setHistory(updated);
      } catch (error) {
        console.error('Error adding to history:', error);
      }
    },
    [history],
  );

  /**
   * Clear search history
   */
  const clearHistory = useCallback(async () => {
    try {
      await Storage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
      setHistory([]);
    } catch (error) {
      console.error('Error clearing history:', error);
      throw error;
    }
  }, []);

  /**
   * Remove a specific history item
   */
  const removeFromHistory = useCallback(
    async (query: string) => {
      try {
        const updated = history.filter(item => item.query !== query);
        await Storage.setItem(STORAGE_KEYS.SEARCH_HISTORY, updated);
        setHistory(updated);
      } catch (error) {
        console.error('Error removing from history:', error);
        throw error;
      }
    },
    [history],
  );

  return {
    history,
    loading,
    addToHistory,
    clearHistory,
    removeFromHistory,
    refresh: loadHistory,
  };
};
