import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TemplateCard } from './TemplateCard';

export const RelatedTemplatesSection = ({
  relatedTemplates,
  onTemplateClick,
}) => {
  if (!relatedTemplates || relatedTemplates.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">Related Templates</h3>
      <ScrollArea className="h-[300px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
          {relatedTemplates.map((relatedTemplate) => (
            <TemplateCard
              key={relatedTemplate.id}
              template={relatedTemplate}
              onPreview={onTemplateClick}
              className="cursor-pointer"
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
