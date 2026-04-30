/**
 * USAGE EXAMPLES for TemplatePreviewSheet Component
 *
 * This file demonstrates how to use the TemplatePreviewSheet component
 * in various scenarios within the application.
 */

import React, { useState } from 'react';
import { TemplatePreviewSheet } from './TemplatePreviewSheet';
import { CreatePromptSheet } from '@/components/modals/CreatePromptSheet';

/**
 * Example 1: Basic Usage with Template Card
 * This shows the most common use case - opening the preview from a template card
 */
export const BasicTemplatePreview = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleTemplateClick = (template) => {
    setSelectedTemplate(template);
    setIsPreviewOpen(true);
  };

  const handleUseTemplate = (template) => {
    // Close the preview sheet
    setIsPreviewOpen(false);

    // Open the CreatePromptSheet with template data
    setSelectedTemplate(template);
    setIsCreateOpen(true);
  };

  return (
    <>
      {/* Template Card that triggers preview */}
      <button onClick={() => handleTemplateClick(exampleTemplate)}>
        Preview Template
      </button>

      {/* Preview Sheet */}
      <TemplatePreviewSheet
        template={selectedTemplate}
        isOpen={isPreviewOpen}
        onOpenChange={setIsPreviewOpen}
        onUseTemplate={handleUseTemplate}
      />

      {/* Create/Edit Sheet for using template */}
      <CreatePromptSheet
        isOpen={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        initialData={selectedTemplate}
        mode="fork"
      />
    </>
  );
};

/**
 * Example 2: Direct Integration with Templates Page
 * Shows how to integrate with a templates gallery page
 */
export const TemplatesGallery = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const { data: templates = [] } = useQuery({
    queryKey: ['templates'],
    queryFn: getTemplates,
  });

  const handleUseTemplate = async (template) => {
    try {
      // Option 1: Create a new prompt based on template
      const newPrompt = await createPrompt({
        title: template.title,
        content: template.content,
        description: template.description,
        tags: template.tags,
        isPublic: false,
      });

      toast.success('Template copied to your prompts!');
      setPreviewOpen(false);

      // Navigate to the new prompt
      navigate(`/prompts/${newPrompt.id}`);
    } catch (error) {
      toast.error('Failed to use template');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onPreview={(t) => {
            setSelectedTemplate(t);
            setPreviewOpen(true);
          }}
        />
      ))}

      <TemplatePreviewSheet
        template={selectedTemplate}
        isOpen={previewOpen}
        onOpenChange={setPreviewOpen}
        onUseTemplate={handleUseTemplate}
      />
    </div>
  );
};

/**
 * Example 3: With Custom Actions
 * Shows how to handle the use template action differently
 */
export const CustomTemplateActions = () => {
  const [template, setTemplate] = useState(null);
  const [open, setOpen] = useState(false);

  const handleUseTemplate = async (template) => {
    // Custom logic - maybe copy to clipboard or open in external editor
    try {
      await navigator.clipboard.writeText(template.content);
      toast.success('Template content copied!');
      setOpen(false);
    } catch (error) {
      toast.error('Failed to copy template');
    }
  };

  return (
    <TemplatePreviewSheet
      template={template}
      isOpen={open}
      onOpenChange={setOpen}
      onUseTemplate={handleUseTemplate}
    />
  );
};

/**
 * Example Template Data Structure
 */
const exampleTemplate = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  title: 'Customer Service Response Template',
  content: `Dear {customer_name},

Thank you for reaching out to us regarding {issue_description}.

We understand your concern about {specific_problem}, and we're here to help.

{resolution_steps}

If you have any further questions, please don't hesitate to contact us at {support_email}.

Best regards,
{agent_name}
{company_name}`,
  description: 'A professional customer service response template with customizable fields',
  tags: ['customer-service', 'communication', 'email'],
  template_category: 'Communication',
  difficulty_level: 'beginner',
  use_count: 145,
  favorites_count: 23,
  is_template: true,
  is_public: true,
  created_at: '2024-01-15T10:30:00Z',
  updated_at: '2024-01-20T14:45:00Z',
};
