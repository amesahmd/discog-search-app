import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { discogsApi } from '../api/discogs';
import { DiscogsSearchResponse, ReleaseDetails } from '../types';

/**
 * Hook to search Discogs database
 * Implements caching and automatic refetching
 * 
 * @param query - Search term
 * @param enabled - Whether the query should run (default: true)
 * @returns Query result with data, loading, and error states
 */
export const useDiscogsSearch = (
  query: string,
  enabled: boolean = true,
): UseQueryResult<DiscogsSearchResponse, Error> => {
  return useQuery({
    queryKey: ['discogs-search', query],
    queryFn: () => discogsApi.searchDatabase(query),
    enabled: enabled && query.length > 0, // Only search if query exists
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch on window focus
  });
};

/**
 * Hook to get detailed information about a release
 * 
 * @param id - Release ID
 * @param type - Resource type (release or master)
 * @param enabled - Whether the query should run (default: true)
 * @returns Query result with detailed release data
 */
export const useReleaseDetails = (
  id: number,
  type: 'release' | 'master' | 'artist' | 'label' = 'release',
  enabled: boolean = true,
): UseQueryResult<ReleaseDetails, Error> => {
  return useQuery({
    queryKey: ['release-details', type, id],
    queryFn: () => discogsApi.getResourceDetails(id, type),
    enabled: enabled && id > 0,
    staleTime: 10 * 60 * 1000, // Cache for 10 minutes (details change less frequently)
    gcTime: 30 * 60 * 1000, // Keep in cache for 30 minutes
    retry: 2,
  });
};

/**
 * Hook to prefetch release details
 * Useful for optimistic loading when user hovers or is likely to navigate
 * 
 * @param id - Release ID
 * @param type - Resource type
 */
export const usePrefetchReleaseDetails = () => {
  // This could be implemented if needed for performance optimization
  // Would use queryClient.prefetchQuery
  return null;
};
