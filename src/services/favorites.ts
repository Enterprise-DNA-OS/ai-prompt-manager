import { supabase } from '@/lib/supabase';
import { getAuthenticatedUser } from '@/lib/auth-guard';

export interface Favorite {
  id: string;
  user_id: string;
  prompt_id: string;
  created_at: string;
}

/**
 * Toggle favorite status for a prompt
 * @returns true if added to favorites, false if removed
 */
export const toggleFavorite = async (promptId: string): Promise<boolean> => {
  const user = await getAuthenticatedUser();

  // Check if prompt is already favorited - using maybeSingle() instead of single()
  const { data: existingFavorite, error: fetchError } = await supabase
    .from('favorites')
    .select()
    .eq('user_id', user.id)
    .eq('prompt_id', promptId)
    .maybeSingle();

  if (fetchError) {
    throw fetchError;
  }

  if (existingFavorite) {
    // Remove favorite
    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('prompt_id', promptId);

    if (error) {
      throw error;
    }
    
    return false;
  } else {
    // Add favorite
    const { error } = await supabase
      .from('favorites')
      .insert([{ user_id: user.id, prompt_id: promptId }]);

    if (error) {
      throw error;
    }
    
    return true;
  }
};

/**
 * Get all favorites for the current user
 */
export const getFavorites = async (): Promise<Favorite[]> => {
  const user = await getAuthenticatedUser();

  const { data, error } = await supabase
    .from('favorites')
    .select('*')
    .eq('user_id', user.id);

  if (error) {
    throw error;
  }

  return (data || []) as Favorite[];
};

/**
 * Check if a prompt is favorited by the current user
 */
export const isFavorite = async (promptId: string): Promise<boolean> => {
  const user = await getAuthenticatedUser();

  const { data, error } = await supabase
    .from('favorites')
    .select('id')
    .eq('user_id', user.id)
    .eq('prompt_id', promptId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return !!data;
};



