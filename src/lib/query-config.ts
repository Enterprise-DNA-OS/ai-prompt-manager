export const QUERY_CONFIG = {
  // For data that should update frequently (e.g., real-time features)
  live: {
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  },
  // Standard config for most data fetching - balanced between freshness and performance
  standard: {
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes (formerly cacheTime)
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
  },
  // For data that changes frequently but doesn't need real-time updates
  normal: {
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  },
  // For data that rarely changes (e.g., static content, templates)
  static: {
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
  },
} as const;

export type QueryConfigType = keyof typeof QUERY_CONFIG;



