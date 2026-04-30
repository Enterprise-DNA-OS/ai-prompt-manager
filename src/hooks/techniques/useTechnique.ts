import { useQuery } from '@tanstack/react-query';
import { getTechnique } from '@/services/techniques';
import { Technique } from '@/lib/techniques-data';

export function useTechnique(slug: string | undefined) {
  return useQuery<Technique | null>({
    queryKey: ['technique', slug],
    queryFn: () => (slug ? getTechnique(slug) : Promise.resolve(null)),
    staleTime: 1000 * 60 * 60, // 1 hour
    enabled: !!slug,
  });
}
