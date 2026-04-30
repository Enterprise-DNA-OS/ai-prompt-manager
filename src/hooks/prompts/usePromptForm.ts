import { useState, useEffect, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPrompt, updatePrompt } from '@/services/prompts';
import type { CreatePromptData, Prompt } from '@/services/prompts';
import { toast } from 'sonner';

export interface PromptFormData {
  title: string;
  content: string;
  description?: string;
  tags: string[];
  isPublic: boolean;
  groupId: string;
  changeDescription: string;
}

export interface InitialPromptData {
  id?: string;
  title?: string;
  content?: string;
  description?: string | null;
  tags?: string[];
  is_public?: boolean;
  isPublic?: boolean;
  team_id?: string;
  teamId?: string;
  group_id?: string | null;
  groupId?: string;
}

export type PromptFormMode = 'create' | 'edit' | 'fork';

export interface UsePromptFormOptions {
  initialData?: InitialPromptData | null;
  mode?: PromptFormMode;
  onSuccess?: () => void;
}

function getInitialState(
  initialData: InitialPromptData | null | undefined, 
  mode: PromptFormMode
): PromptFormData {
  if (mode === 'create' && !initialData?.title) {
    return {
      title: '',
      content: '',
      description: undefined,
      tags: [],
      isPublic: false,
      groupId: 'none',
      changeDescription: ''
    };
  }

  return {
    title: initialData?.title || '',
    content: initialData?.content || '',
    description: initialData?.description || undefined,
    tags: initialData?.tags || [],
    isPublic: initialData?.is_public ?? initialData?.isPublic ?? false,
    groupId: initialData?.group_id || initialData?.groupId || 'none',
    changeDescription: ''
  };
}

export function usePromptForm({ 
  initialData = null, 
  mode = 'create', 
  onSuccess 
}: UsePromptFormOptions = {}) {
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState<PromptFormData>(() => 
    getInitialState(initialData, mode)
  );

  // Reset form when initialData or mode changes
  useEffect(() => {
    setFormData(getInitialState(initialData, mode));
  }, [initialData, mode]);

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: CreatePromptData) => createPrompt(data),
    onSuccess: () => {
      toast.success('Prompt created successfully!');
      queryClient.invalidateQueries({ queryKey: ['prompts'] });
      if (formData.groupId && formData.groupId !== 'none') {
        queryClient.invalidateQueries({ queryKey: ['group-prompts', formData.groupId] });
      }
      resetForm();
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast.error(`Failed to create prompt: ${error.message}`);
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePromptData }) => 
      updatePrompt(id, data),
    onSuccess: (_, variables) => {
      toast.success('Prompt updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['prompts'] });
      queryClient.invalidateQueries({ queryKey: ['prompt', variables.id] });
      if (formData.groupId && formData.groupId !== 'none') {
        queryClient.invalidateQueries({ queryKey: ['group-prompts', formData.groupId] });
      }
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast.error(`Failed to update prompt: ${error.message}`);
    },
  });

  const resetForm = useCallback(() => {
    setFormData({
      title: '',
      content: '',
      description: undefined,
      tags: [],
      isPublic: false,
      groupId: 'none',
      changeDescription: ''
    });
  }, []);

  const updateField = useCallback(<K extends keyof PromptFormData>(
    field: K, 
    value: PromptFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const submit = useCallback(() => {
    if (!formData.title?.trim() || !formData.content?.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const submitData: CreatePromptData = {
      title: formData.title,
      content: formData.content,
      description: formData.description || undefined,
      tags: formData.tags,
      isPublic: formData.isPublic,
      groupId: formData.groupId === 'none' ? null : formData.groupId,
      changeDescription: formData.changeDescription || undefined
    };

    if (mode === 'edit' && initialData?.id) {
      updateMutation.mutate({ id: initialData.id, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  }, [formData, mode, initialData, createMutation, updateMutation]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    submit();
  }, [submit]);

  const isValid = Boolean(formData.title?.trim() && formData.content?.trim());
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return {
    formData,
    setFormData,
    updateField,
    submit,
    handleSubmit,
    resetForm,
    isValid,
    isSubmitting,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    createError: createMutation.error,
    updateError: updateMutation.error
  };
}



