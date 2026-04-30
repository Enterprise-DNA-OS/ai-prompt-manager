import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Group } from '@/services/groups';
import { QUERY_CONFIG } from '@/lib/query-config';

const getGroupDetails = async (groupId: string): Promise<Group> => {
  const { data, error } = await supabase
    .from('groups')
    .select(`
      id,
      name,
      description,
      created_at,
      updated_at,
      created_by
    `)
    .eq('id', groupId)
    .single();

  if (error) throw error;
  return data as Group;
};

export const useGroupDetails = (groupId: string | undefined) => {
  const { data: group, isLoading, error } = useQuery<Group, Error>({
    queryKey: ['group', groupId],
    queryFn: () => getGroupDetails(groupId!),
    enabled: !!groupId,
    ...QUERY_CONFIG.standard,
  });

  return { group, isLoading, error };
};



