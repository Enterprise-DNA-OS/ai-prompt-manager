import { useQuery } from '@tanstack/react-query';
import { getPrompt } from '@/services/prompts';
import type { Prompt } from '@/services/prompts';
import { QUERY_CONFIG } from '@/lib/query-config';

export const usePrompt = (promptId: string | undefined) => {
  return useQuery<Prompt, Error>({
    queryKey: ['prompt', promptId],
    queryFn: () => getPrompt(promptId!),
    enabled: !!promptId,
    ...QUERY_CONFIG.standard,
  });
};



