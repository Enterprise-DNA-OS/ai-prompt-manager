import { useQuery } from '@tanstack/react-query';
import { getTechniques, filterTechniques } from '@/services/techniques';
import { Technique } from '@/lib/techniques-data';

export function useTechniques() {
  return useQuery<Technique[]>({
    queryKey: ['techniques'],
    queryFn: () => getTechniques(),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useFilteredTechniques(
  query: string = '',
  categories: string[] = [],
  difficulties: string[] = []
) {
  return useQuery<Technique[]>({
    queryKey: ['techniques', 'filtered', query, categories, difficulties],
    queryFn: () => filterTechniques(query, categories, difficulties),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
