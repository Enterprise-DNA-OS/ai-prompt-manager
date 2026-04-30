import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import type { Prompt } from '@/services/prompts';
import { QUERY_CONFIG } from '@/lib/query-config';

async function getUserPrompts(userId: string | undefined): Promise<Prompt[]> {
  if (!userId) return [];

  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return (data || []) as Prompt[];
}

export const usePrompts = () => {
  const { user } = useAuth();

  const {
    data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['prompts', user?.id],
    queryFn: () => getUserPrompts(user?.id),
    enabled: !!user?.id,
    ...QUERY_CONFIG.standard,
  });

  return {
    data,
    isLoading,
    error,
  };
};



