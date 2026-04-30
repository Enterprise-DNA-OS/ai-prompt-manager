import { supabase } from '@/lib/supabase';
import { getAuthenticatedUser, AuthError } from '@/lib/auth-guard';
import { queryClient } from '@/lib/react-query';

// Types
export interface CreatePromptData {
  title: string;
  content: string;
  description?: string;
  tags?: string[];
  isPublic?: boolean;
  groupId?: string | null;
  changeDescription?: string;
}

export interface UpdatePromptData extends CreatePromptData {}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  description: string | null;
  tags: string[];
  is_public: boolean;
  is_template?: boolean;
  template_category?: string | null;
  version: number;
  user_id: string;
  group_id: string | null;
  created_at: string;
  updated_at: string;
  versionCount?: number;
}

export interface PromptVersion {
  id: string;
  prompt_id: string;
  version_number: number;
  title: string;
  content: string;
  description: string | null;
  tags: string[];
  change_description: string | null;
  created_by: string;
  created_at: string;
}

export interface VersionInfo {
  version: number;
  versionCount: number;
}

export interface VersionsResult {
  versions: PromptVersion[];
  hasMore: boolean;
}

// Service functions - no toast calls, let callers handle notifications

export const createPrompt = async (promptData: CreatePromptData): Promise<Prompt> => {
  if (!promptData.title?.trim() || !promptData.content?.trim()) {
    throw new Error('Title and content are required');
  }

  const user = await getAuthenticatedUser();

  // Prepare the prompt data according to the database schema
  const promptInsertData = {
    title: promptData.title.trim(),
    content: promptData.content.trim(),
    description: promptData.description?.trim() || null,
    tags: Array.isArray(promptData.tags) ? promptData.tags : [],
    is_public: promptData.isPublic === true,
    user_id: user.id,
    group_id: promptData.groupId && promptData.groupId !== 'none' ? promptData.groupId : null
  };

  console.log('Creating prompt with data:', { ...promptInsertData, user_id: 'REDACTED' });

  const { data, error } = await supabase
    .from('prompts')
    .insert([promptInsertData])
    .select();

  if (error) {
    console.error('Supabase insert error:', {
      code: error.code,
      message: error.message,
      hint: (error as any).hint,
      details: (error as any).details,
    });
    throw new Error(`Failed to create prompt: ${(error as any).hint || error.message}`);
  }

  if (!data || data.length === 0) {
    const msg = 'RLS policy blocked insert or no data returned';
    console.error(msg, { promptInsertData, userId: user.id });
    throw new Error(msg);
  }

  // Create initial version - don't fail if this fails
  try {
    await createPromptVersion(data[0].id, {
      ...promptData,
      changeDescription: 'Initial version'
    });
  } catch (versionError) {
    console.warn('Warning: Could not create initial version:', versionError);
  }

  // Invalidate queries
  queryClient.invalidateQueries({ queryKey: ['prompts'] });
  if (promptData.groupId && promptData.groupId !== 'none') {
    queryClient.invalidateQueries({ queryKey: ['group-prompts', promptData.groupId] });
  }

  return data[0] as Prompt;
};

export const getPrompt = async (promptId: string): Promise<Prompt> => {
  if (!promptId) {
    throw new Error('Prompt ID is required');
  }

  const user = await getAuthenticatedUser();

  const { data, error } = await supabase
    .from('prompts')
    .select(`
      id,
      title,
      content,
      description,
      tags,
      is_public,
      version,
      user_id,
      group_id,
      created_at,
      updated_at,
      prompt_versions(count)
    `)
    .eq('id', promptId)
    .or(`is_public.eq.true,user_id.eq.${user.id}`)
    .single();

  if (error) {
    console.error('Error fetching prompt:', error);
    if (error.code === 'PGRST116') {
      throw new Error('Prompt not found');
    }
    throw error;
  }

  if (!data) {
    throw new Error('Prompt not found');
  }

  return {
    ...data,
    versionCount: (data.prompt_versions as { count: number }[])?.[0]?.count || 0
  } as Prompt;
};

export const getPromptVersionInfo = async (promptId: string): Promise<VersionInfo> => {
  try {
    const { data, error } = await supabase
      .from('prompt_versions')
      .select('version_number')
      .eq('prompt_id', promptId)
      .order('version_number', { ascending: false });

    if (error) {
      console.error('Error fetching version info:', error);
      return { version: 1, versionCount: 0 };
    }

    return {
      version: data[0]?.version_number || 1,
      versionCount: data?.length || 0
    };
  } catch (error) {
    console.error('Error in getPromptVersionInfo:', error);
    return { version: 1, versionCount: 0 };
  }
};

export const getPromptVersions = async (
  promptId: string, 
  options: { limit?: number; offset?: number } = {}
): Promise<VersionsResult> => {
  const { limit = 5, offset = 0 } = options;
  
  const { data: versions, error } = await supabase
    .from('prompt_versions')  
    .select('*')
    .eq('prompt_id', promptId)
    .order('version_number', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    console.error('Error fetching versions:', error);
    throw error;
  }

  return {
    versions: versions as PromptVersion[],
    hasMore: versions.length === limit
  };
};

export const getPromptVersionDetails = async (versionId: string): Promise<PromptVersion> => {
  const { data, error } = await supabase
    .from('prompt_version_details_mv')  
    .select('*')
    .eq('id', versionId)
    .single();

  if (error) {
    console.error('Error fetching version details:', error);
    throw error;
  }

  return data as PromptVersion;
};

export const createPromptVersion = async (
  promptId: string,
  versionData: CreatePromptData
): Promise<PromptVersion | null> => {
  const user = await getAuthenticatedUser();

  // Get the latest version number for this prompt
  const { data: versions, error: versionsError } = await supabase
    .from('prompt_versions')
    .select('version_number')
    .eq('prompt_id', promptId)
    .order('version_number', { ascending: false })
    .limit(1);

  if (versionsError) {
    console.error('Error getting latest version:', versionsError);
    // Don't throw - just use version 1
  }

  // Calculate next version number
  const nextVersionNumber = versions && versions.length > 0 ? versions[0].version_number + 1 : 1;

  const versionInsertData = {
    prompt_id: promptId,
    version_number: nextVersionNumber,
    title: versionData.title?.trim() || '',
    content: versionData.content?.trim() || '',
    tags: Array.isArray(versionData.tags) ? versionData.tags : [],
    description: versionData.description?.trim() || null,
    change_description: versionData.changeDescription?.trim() || null,
    created_by: user.id
  };

  const { data, error } = await supabase
    .from('prompt_versions')
    .insert([versionInsertData])
    .select();

  if (error) {
    console.error('Error creating prompt version:', {
      code: error.code,
      message: error.message,
      hint: (error as any).hint
    });
    throw error;
  }

  if (!data || data.length === 0) {
    console.warn('Version created but no data returned');
    return null;
  }

  return data[0] as PromptVersion;
};

export const updatePrompt = async (
  promptId: string, 
  promptData: UpdatePromptData
): Promise<Prompt> => {
  const user = await getAuthenticatedUser();

  // First, get the current prompt data
  const { data: currentPrompt, error: promptError } = await supabase
    .from('prompts')
    .select('*')
    .eq('id', promptId)
    .single();

  if (promptError) {
    console.error('Error fetching current prompt:', promptError);
    throw promptError;
  }

  // Get the latest version number
  const { data: versions, error: versionsError } = await supabase
    .from('prompt_versions')
    .select('version_number')
    .eq('prompt_id', promptId)
    .order('version_number', { ascending: false })
    .limit(1);

  if (versionsError) {
    console.error('Error getting latest version:', versionsError);
    throw versionsError;
  }

  const nextVersionNumber = versions && versions.length > 0 ? versions[0].version_number + 1 : 1;

  // Create a version of the current prompt before updating
  const versionData = {
    prompt_id: promptId,
    version_number: nextVersionNumber,
    title: currentPrompt.title,
    content: currentPrompt.content,
    description: currentPrompt.description || null,
    tags: currentPrompt.tags || [],
    change_description: promptData.changeDescription || 'Updated prompt',
    created_by: user.id
  };

  // Create the version entry
  const { error: versionError } = await supabase
    .from('prompt_versions')
    .insert(versionData);

  if (versionError) {
    console.error('Error creating version:', versionError);
    throw versionError;
  }

  // Update the prompt with the new data
  const promptUpdateData = {
    title: promptData.title,
    content: promptData.content,
    description: promptData.description || null,
    tags: promptData.tags || [],
    is_public: promptData.isPublic,
    group_id: promptData.groupId && promptData.groupId !== 'none' ? promptData.groupId : null,
    updated_at: new Date().toISOString()
  };

  // Update the prompt
  const { data: updatedPrompt, error: updateError } = await supabase
    .from('prompts')
    .update(promptUpdateData)
    .eq('id', promptId)
    .select()
    .single();

  if (updateError) {
    console.error('Error updating prompt:', updateError);
    throw updateError;
  }

  return updatedPrompt as Prompt;
};

export const deletePrompt = async (promptId: string): Promise<void> => {
  await getAuthenticatedUser();

  // Get the prompt first to know its group_id
  const { data: prompt, error: promptError } = await supabase
    .from('prompts')
    .select('group_id')
    .eq('id', promptId)
    .single();

  if (promptError) {
    console.error('Error fetching prompt:', promptError);
    throw promptError;
  }

  // Delete the prompt and its versions (cascade delete should handle versions)
  const { error } = await supabase
    .from('prompts')
    .delete()
    .eq('id', promptId);

  if (error) {
    console.error('Error deleting prompt:', error);
    throw error;
  }

  // Invalidate queries
  queryClient.invalidateQueries({ queryKey: ['prompts'] });
  if (prompt?.group_id) {
    queryClient.invalidateQueries({ queryKey: ['group-prompts', prompt.group_id] });
  }
};

export const getTemplates = async (): Promise<Prompt[]> => {
  console.log('Fetching templates...');
  
  const { data, error } = await supabase
    .from('prompts')
    .select(`
      id,
      title,
      content,
      description,
      tags,
      is_public,
      is_template,
      template_category,
      version,
      created_at,
      updated_at,
      user_id
    `)
    .eq('is_template', true)
    .is('deleted_at', null)
    .order('template_category', { ascending: true });

  if (error) {
    console.error('Error fetching templates:', error);
    throw error;
  }

  console.log('Raw template data from database:', {
    count: data?.length,
    templates: data,
    categories: data ? [...new Set(data.map(t => t.template_category || 'Uncategorized'))] : []
  });

  return (data || []) as Prompt[];
};

export const createTemplate = async (templateData: Partial<Prompt>): Promise<Prompt> => {
  const user = await getAuthenticatedUser();

  const templateInsertData = {
    ...templateData,
    is_template: true,
    user_id: user.id,
    is_public: true // Templates are always public
  };

  const { data, error } = await supabase
    .from('prompts')
    .insert([templateInsertData])
    .select();

  if (error) throw error;
  
  queryClient.invalidateQueries({ queryKey: ['templates'] });
  return data[0] as Prompt;
};

export const useTemplateAsPrompt = async (templateId: string): Promise<Prompt> => {
  const template = await getPrompt(templateId);
  if (!template) throw new Error('Template not found');

  // Create a new prompt based on the template
  const promptData: CreatePromptData = {
    title: template.title,
    content: template.content,
    description: template.description || undefined,
    tags: template.tags,
    isPublic: false
  };

  return await createPrompt(promptData);
};



