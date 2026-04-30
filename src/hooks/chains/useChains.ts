import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getChains, 
  getChain, 
  createChain, 
  updateChain, 
  deleteChain 
} from '@/services/chains';
import type { Chain, CreateChainData, UpdateChainData } from '@/services/chains';
import { toast } from 'sonner';
import { QUERY_CONFIG } from '@/lib/query-config';

export const useChains = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    error,
  } = useQuery<Chain[], Error>({
    queryKey: ['chains', user?.id],
    queryFn: getChains,
    enabled: !!user?.id,
    ...QUERY_CONFIG.standard,
  });

  const createChainMutation = useMutation({
    mutationFn: (chainData: CreateChainData) => createChain(chainData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chains'] });
      toast.success('Chain created successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create chain: ${error.message}`);
    },
  });

  const updateChainMutation = useMutation({
    mutationFn: ({ chainId, data }: { chainId: string; data: UpdateChainData }) => 
      updateChain(chainId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['chains'] });
      queryClient.invalidateQueries({ queryKey: ['chain', variables.chainId] });
      toast.success('Chain updated successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update chain: ${error.message}`);
    },
  });

  const deleteChainMutation = useMutation({
    mutationFn: (chainId: string) => deleteChain(chainId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chains'] });
      toast.success('Chain deleted successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete chain: ${error.message}`);
    },
  });

  return {
    data,
    chains: data || [],
    isLoading,
    error,
    createChain: createChainMutation.mutate,
    updateChain: updateChainMutation.mutate,
    deleteChain: deleteChainMutation.mutate,
    isCreating: createChainMutation.isPending,
    isUpdating: updateChainMutation.isPending,
    isDeleting: deleteChainMutation.isPending,
  };
};

export const useChain = (chainId: string | undefined) => {
  return useQuery<Chain, Error>({
    queryKey: ['chain', chainId],
    queryFn: () => getChain(chainId!),
    enabled: !!chainId,
    ...QUERY_CONFIG.standard,
  });
};



