import { supabase } from '@/lib/supabase';
import { getAuthenticatedUser } from '@/lib/auth-guard';

// Types
export interface Group {
  id: string;
  name: string;
  description: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface CreateGroupData {
  name: string;
  description?: string;
}

export interface UpdateGroupData {
  name: string;
  description?: string;
}

export interface GroupPrompt {
  id: string;
  title: string;
  content: string;
  description: string | null;
  tags: string[];
  is_public: boolean;
  version: number;
  user_id: string;
  group_id: string;
  created_at: string;
  updated_at: string;
}

// Service functions - no toast calls

export const getGroups = async (): Promise<Group[]> => {
  const user = await getAuthenticatedUser();

  // Get groups where user is the creator OR a member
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
    .eq('created_by', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching groups:', error);
    throw error;
  }

  return (data || []) as Group[];
};

export const getGroupPrompts = async (groupId: string): Promise<GroupPrompt[]> => {
  const user = await getAuthenticatedUser();

  console.log('Fetching prompts for group:', groupId);

  // First verify the group exists and user has access
  const { data: groups, error: groupError } = await supabase
    .from('groups')
    .select('id')
    .eq('id', groupId)
    .eq('created_by', user.id);

  if (groupError || !groups || groups.length === 0) {
    console.error('Group not found or access denied:', groupError);
    throw new Error('Group not found or access denied');
  }

  // Get prompts for this group
  const { data: prompts, error: promptsError } = await supabase
    .from('prompts')
    .select('*')
    .eq('group_id', groupId)
    .eq('user_id', user.id);

  if (promptsError) {
    console.error('Error fetching group prompts:', promptsError);
    throw promptsError;
  }

  console.log('Found prompts:', prompts?.length || 0);
  return (prompts || []) as GroupPrompt[];
};

export const createGroup = async ({ name, description }: CreateGroupData): Promise<Group> => {
  const user = await getAuthenticatedUser();

  console.log('Creating group with:', { name, description, user_id: user.id });

  const { data, error } = await supabase
    .from('groups')
    .insert([{
      name,
      description,
      created_by: user.id
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating group:', error);
    throw error;
  }

  if (!data) {
    throw new Error('No data returned after creating group');
  }

  console.log('Group created successfully:', data);
  return data as Group;
};

export const updateGroup = async (
  groupId: string, 
  { name, description }: UpdateGroupData
): Promise<Group | undefined> => {
  const user = await getAuthenticatedUser();

  const { data, error } = await supabase
    .from('groups')
    .update({ name, description })
    .eq('id', groupId)
    .eq('created_by', user.id)
    .select();

  if (error) throw error;
  return data?.[0] as Group | undefined;
};

export const deleteGroup = async (groupId: string): Promise<void> => {
  const user = await getAuthenticatedUser();

  const { error } = await supabase
    .from('groups')
    .delete()
    .eq('id', groupId)
    .eq('created_by', user.id);

  if (error) throw error;
};



