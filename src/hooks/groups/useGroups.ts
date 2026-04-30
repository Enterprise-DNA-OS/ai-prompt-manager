import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getGroups, 
  createGroup, 
  updateGroup, 
  deleteGroup 
} from '@/services/groups';
import type { Group, CreateGroupData, UpdateGroupData } from '@/services/groups';
import { toast } from 'sonner';
import { QUERY_CONFIG } from '@/lib/query-config';

export const useGroups = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: groups,
    isLoading,
    error,
  } = useQuery<Group[], Error>({
    queryKey: ['groups', user?.id],
    queryFn: getGroups,
    enabled: !!user?.id,
    ...QUERY_CONFIG.standard,
  });

  const createGroupMutation = useMutation({
    mutationFn: (data: CreateGroupData) => createGroup(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups', user?.id] });
      toast.success('Group created successfully');
    },
    onError: (error: Error) => {
      console.error('Error creating group:', error);
      toast.error(`Failed to create group: ${error.message}`);
    },
  });

  const updateGroupMutation = useMutation({
    mutationFn: ({ groupId, data }: { groupId: string; data: UpdateGroupData }) => 
      updateGroup(groupId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups', user?.id] });
      toast.success('Group updated successfully');
    },
    onError: (error: Error) => {
      console.error('Error updating group:', error);
      toast.error(`Failed to update group: ${error.message}`);
    },
  });

  const deleteGroupMutation = useMutation({
    mutationFn: (groupId: string) => deleteGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups', user?.id] });
      toast.success('Group deleted successfully');
    },
    onError: (error: Error) => {
      console.error('Error deleting group:', error);
      toast.error('Failed to delete group');
    },
  });

  return {
    groups: groups || [],
    isLoading,
    error,
    createGroup: createGroupMutation.mutate,
    updateGroup: updateGroupMutation.mutate,
    deleteGroup: deleteGroupMutation.mutate,
    isCreating: createGroupMutation.isPending,
    isUpdating: updateGroupMutation.isPending,
    isDeleting: deleteGroupMutation.isPending,
  };
};



