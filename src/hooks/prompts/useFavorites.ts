import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toggleFavorite } from "@/services/favorites";
import { toast } from "sonner";
import { QUERY_CONFIG } from "@/lib/query-config";

interface Group {
  id: string;
  name: string;
  description: string | null;
}

interface FavoritePrompt {
  id: string;
  title: string;
  content: string;
  description: string | null;
  tags: string[];
  is_public: boolean;
  group_id: string | null;
  starred: boolean;
  groups?: Group | null;
  favorites?: unknown[];
}

interface GroupedFavorites {
  groupId: string;
  groupName: string;
  description: string | null;
  prompts: FavoritePrompt[];
}

export const useFavorites = () => {
  const queryClient = useQueryClient();

  const query = useQuery<GroupedFavorites[], Error>({
    queryKey: ['favorites'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      // Get all favorited prompts for the user
      const { data: favorites, error } = await supabase
        .from('prompts')
        .select(`
          *,
          favorites!inner(*),
          groups:group_id(
            id,
            name,
            description
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching favorites:', error);
        throw error;
      }

      if (!favorites) {
        return [];
      }

      // Group the favorites by their group
      const groupedFavorites = favorites.reduce<Record<string, GroupedFavorites>>((acc, prompt) => {
        const groupId = prompt.group_id || 'ungrouped';
        const group = prompt.groups || { id: 'ungrouped', name: 'Ungrouped', description: 'Prompts not assigned to any group' };
        
        if (!acc[groupId]) {
          acc[groupId] = {
            groupId: group.id,
            groupName: group.name,
            description: group.description,
            prompts: []
          };
        }
        
        acc[groupId].prompts.push({
          ...prompt,
          starred: true // These are all favorites
        });
        
        return acc;
      }, {});

      return Object.values(groupedFavorites);
    },
    retry: 1,
    refetchOnWindowFocus: true
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: (promptId: string) => toggleFavorite(promptId),
    onSuccess: (wasAdded) => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['prompts'] });
      toast.success(wasAdded ? "Added to favorites" : "Removed from favorites");
    },
    onError: (error: Error) => {
      toast.error(`Failed to update favorite: ${error.message}`);
    },
  });

  return {
    ...query,
    toggleFavorite: toggleFavoriteMutation.mutate,
    isToggling: toggleFavoriteMutation.isPending,
  };
};



