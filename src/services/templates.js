import { supabase } from '@/lib/supabase';
import { queryClient } from '@/lib/react-query';

export const getTemplates = async () => {
  try {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .eq('is_template', true)
      .order('template_category', { ascending: true });

    if (error) {
      console.error('Error fetching templates:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in getTemplates:', error);
    throw error;
  }
};

export const getFeaturedTemplates = async () => {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('is_template', true)
    .eq('is_featured', true)
    .order('use_count', { ascending: false })
    .limit(15);

  if (error) {
    console.error('Error fetching featured templates:', error);
    throw error;
  }

  return data || [];
};

export const getRelatedTemplates = async (templateId, limit = 6) => {
  // Get the current template to find its category
  const { data: template, error: templateError } = await supabase
    .from('prompts')
    .select('template_category, tags')
    .eq('id', templateId)
    .eq('is_template', true)
    .single();

  if (templateError) {
    console.error('Error fetching template:', templateError);
    throw templateError;
  }

  // Get related templates from same category
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('is_template', true)
    .eq('template_category', template.template_category)
    .neq('id', templateId)
    .limit(limit);

  if (error) {
    console.error('Error fetching related templates:', error);
    throw error;
  }

  return data || [];
};

export const incrementTemplateUsage = async (templateId) => {
  const { error } = await supabase.rpc('increment_template_usage', {
    template_id: templateId,
  });

  if (error) {
    console.error('Error incrementing template usage:', error);
    // Don't throw - this is non-critical
  }

  // Invalidate template queries to refresh counts
  queryClient.invalidateQueries({ queryKey: ['templates'] });
  queryClient.invalidateQueries({ queryKey: ['featured-templates'] });
};
