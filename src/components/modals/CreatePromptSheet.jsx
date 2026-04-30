import React from 'react';
import { PromptForm } from '@/components/forms';
import { usePromptForm } from '@/hooks/prompts';
import { usePromptLimits } from '@/hooks/billing';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const CreatePromptSheet = ({ trigger, isOpen, onOpenChange, initialData = null, mode = 'create' }) => {
  const { canCreatePrompt, promptCount, promptLimit, isSubscribed } = usePromptLimits();
  
  const {
    formData,
    setFormData,
    handleSubmit,
    resetForm,
    isSubmitting
  } = usePromptForm({
    initialData,
    mode,
    onSuccess: () => {
      onOpenChange?.(false);
      if (mode !== 'edit') {
        resetForm();
      }
    }
  });

  // Adapt formData to match the expected prop structure for PromptForm
  const newPrompt = formData;
  const setNewPrompt = setFormData;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        {trigger}
      </SheetTrigger>
      <SheetContent className="sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>
            {mode === 'edit' ? 'Edit Prompt' : (mode === 'fork' ? 'Fork Prompt' : 'Create New Prompt')}
          </SheetTitle>
          <SheetDescription>
            {mode === 'edit' 
              ? 'Update your prompt details' 
              : (mode === 'fork'
                ? 'Fork this prompt to your library' 
                : <>
                    Add a new prompt to your library
                  </>
                )
            }
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <PromptForm
            newPrompt={newPrompt}
            setNewPrompt={setNewPrompt}
            onSubmit={handleSubmit}
            initialData={initialData}
            isEditing={!!initialData}
            mode={mode}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export { CreatePromptSheet };
