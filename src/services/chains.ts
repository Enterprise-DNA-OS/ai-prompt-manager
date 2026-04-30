import { supabase } from '@/lib/supabase';
import { getAuthenticatedUser } from '@/lib/auth-guard';
import { queryClient } from '@/lib/react-query';

// Types
export interface ChainPrompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  sequence_order?: number;
}

export interface Chain {
  id: string;
  title: string;
  description: string | null;
  user_id: string;
  created_at: string;
  updated_at: string;
  prompts?: ChainPrompt[];
}

export interface CreateChainData {
  title: string;
  description?: string;
  prompts?: string[]; // Array of prompt IDs
}

export interface UpdateChainData {
  title: string;
  description?: string;
  prompts?: string[]; // Array of prompt IDs
}

// Service functions - no toast calls

export const createChain = async (chainData: CreateChainData): Promise<Chain> => {
  const user = await getAuthenticatedUser();

  // Insert the chain
  const { data: chain, error: chainError } = await supabase
    .from('chains')
    .insert({
      title: chainData.title,
      description: chainData.description,
      user_id: user.id
    })
    .select()
    .single();

  if (chainError) {
    throw chainError;
  }

  // If prompts were provided, add them to the chain
  if (chainData.prompts?.length) {
    const chainPrompts = chainData.prompts.map((promptId, index) => ({
      chain_id: chain.id,
      prompt_id: promptId,
      sequence_order: index + 1
    }));

    const { error: promptsError } = await supabase
      .from('chain_prompts')
      .insert(chainPrompts);

    if (promptsError) {
      // If adding prompts fails, delete the chain to maintain consistency
      await supabase.from('chains').delete().eq('id', chain.id);
      throw promptsError;
    }
  }

  queryClient.invalidateQueries({ queryKey: ['chains'] });
  return chain as Chain;
};

export const getChains = async (): Promise<Chain[]> => {
  await getAuthenticatedUser();

  const { data: chains, error } = await supabase
    .from('chains')
    .select(`
      *,
      chain_prompts!inner (
        id,
        sequence_order,
        prompt:prompts!inner (
          id,
          title,
          content
        )
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching chains:', error);
    throw error;
  }

  // Transform the data structure to match the expected format
  const transformedChains = (chains || []).map(chain => ({
    ...chain,
    prompts: (chain.chain_prompts || [])
      .sort((a: { sequence_order: number }, b: { sequence_order: number }) => 
        a.sequence_order - b.sequence_order
      )
      .map((cp: { prompt: ChainPrompt }) => cp.prompt)
  }));

  return transformedChains as Chain[];
};

export const getChain = async (chainId: string): Promise<Chain> => {
  const { data: chain, error } = await supabase
    .from('chains')
    .select(`
      *,
      chain_prompts (
        sequence_order,
        prompts (
          id,
          title,
          description,
          content,
          created_at,
          updated_at
        )
      )
    `)
    .eq('id', chainId)
    .single();

  if (error) {
    console.error('Error fetching chain:', error);
    throw error;
  }

  // Transform the data structure to match the expected format
  const transformedChain = {
    ...chain,
    prompts: (chain.chain_prompts || [])
      .sort((a: { sequence_order: number }, b: { sequence_order: number }) => 
        a.sequence_order - b.sequence_order
      )
      .map((cp: { prompts: ChainPrompt; sequence_order: number }) => ({
        ...cp.prompts,
        sequence_order: cp.sequence_order
      }))
  };

  return transformedChain as Chain;
};

export const updateChain = async (
  chainId: string, 
  chainData: UpdateChainData
): Promise<void> => {
  if (!chainId) {
    throw new Error('Chain ID is required for updates');
  }

  await getAuthenticatedUser();

  // Update chain metadata
  const { error: chainError } = await supabase
    .from('chains')
    .update({
      title: chainData.title,
      description: chainData.description,
      updated_at: new Date().toISOString()
    })
    .eq('id', chainId);

  if (chainError) {
    throw chainError;
  }

  // Delete existing prompt associations
  const { error: deleteError } = await supabase
    .from('chain_prompts')
    .delete()
    .eq('chain_id', chainId);

  if (deleteError) {
    console.error('Error deleting existing prompts:', deleteError);
    throw deleteError;
  }

  // Add new prompt associations
  if (chainData.prompts?.length) {
    const chainPrompts = chainData.prompts.map((promptId, index) => ({
      chain_id: chainId,
      prompt_id: promptId,
      sequence_order: index + 1
    }));

    const { error: insertError } = await supabase
      .from('chain_prompts')
      .insert(chainPrompts);

    if (insertError) {
      console.error('Error adding new prompts:', insertError);
      throw insertError;
    }
  }

  queryClient.invalidateQueries({ queryKey: ['chains'] });
  queryClient.invalidateQueries({ queryKey: ['chain', chainId] });
};

export const deleteChain = async (chainId: string): Promise<void> => {
  const { error } = await supabase
    .from('chains')
    .delete()
    .eq('id', chainId);

  if (error) {
    throw error;
  }

  queryClient.invalidateQueries({ queryKey: ['chains'] });
};



