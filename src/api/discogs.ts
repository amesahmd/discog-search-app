import { apiClient } from './client';
import { DiscogsSearchResponse, ReleaseDetails } from '../types';
import { API_CONFIG } from '../constants/config';

/**
 * Search the Discogs database
 * @param query - Search term
 * @param type - Optional filter by type (release, master, artist, label)
 * @returns Search results with pagination
 */
export const searchDatabase = async (
  query: string,
  type?: 'release' | 'master' | 'artist' | 'label',
): Promise<DiscogsSearchResponse> => {
  const params: Record<string, string | number> = {
    q: query,
    per_page: API_CONFIG.MAX_RESULTS_PER_PAGE,
    page: 1,
  };

  if (type) {
    params.type = type;
  }

  const response = await apiClient.get<DiscogsSearchResponse>(
    '/database/search',
    { params },
  );

  return response.data;
};

/**
 * Get detailed information about a release
 * @param id - Release ID
 * @returns Detailed release information
 */
export const getReleaseDetails = async (
  id: number,
): Promise<ReleaseDetails> => {
  const response = await apiClient.get<ReleaseDetails>(`/releases/${id}`);
  return response.data;
};

/**
 * Get detailed information about a master release
 * Master releases represent the main version of a release
 * @param id - Master release ID
 * @returns Detailed master release information
 */
export const getMasterReleaseDetails = async (
  id: number,
): Promise<ReleaseDetails> => {
  const response = await apiClient.get<ReleaseDetails>(`/masters/${id}`);
  return response.data;
};

/**
 * Get details for any type of resource
 * Determines the correct endpoint based on type
 * @param id - Resource ID
 * @param type - Resource type
 * @returns Detailed resource information
 */
export const getResourceDetails = async (
  id: number,
  type: 'release' | 'master' | 'artist' | 'label',
): Promise<ReleaseDetails> => {
  switch (type) {
    case 'master':
      return getMasterReleaseDetails(id);
    case 'release':
      return getReleaseDetails(id);
    // For artist and label, we'll use release endpoint as fallback
    // In production, you'd implement specific handlers for these
    default:
      return getReleaseDetails(id);
  }
};

/**
 * Discogs API client object with all methods
 * Provides a clean interface for importing in other files
 */
export const discogsApi = {
  searchDatabase,
  getReleaseDetails,
  getMasterReleaseDetails,
  getResourceDetails,
};
