import { QueryClient } from '@tanstack/react-query';
import { QUERY_CONFIG } from './query-config';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Use standard config as the default
      staleTime: QUERY_CONFIG.standard.staleTime,
      gcTime: QUERY_CONFIG.standard.gcTime,
      refetchOnWindowFocus: QUERY_CONFIG.standard.refetchOnWindowFocus,
      refetchOnReconnect: QUERY_CONFIG.standard.refetchOnReconnect,
      retry: QUERY_CONFIG.standard.retry,
    },
    mutations: {
      // Retry mutations once on failure
      retry: 1,
    },
  },
});

