import React, { useMemo } from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Eye, Tag, Calendar } from 'lucide-react';
import { PreviewTab, VariablesTab, DetailsTab } from './TemplatePreviewTabs';
import { RelatedTemplatesSection } from './RelatedTemplatesSection';

const extractVariables = (content) => {
  if (!content) return [];
  const variablePattern = /\{([^}]+)\}/g;
  const matches = content.matchAll(variablePattern);
  const uniqueVars = new Set();

  for (const match of matches) {
    uniqueVars.add(match[1].trim());
  }

  return Array.from(uniqueVars);
};

export const TemplatePreviewContent = ({
  template,
  copiedContent,
  relatedTemplates,
  onCopyContent,
  onRelatedTemplateClick,
}) => {
  const variables = useMemo(() => {
    if (!template?.content) return [];
    return extractVariables(template.content);
  }, [template?.content]);

  return (
    <>
      <Tabs defaultValue="preview" className="mt-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="preview">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </TabsTrigger>
          <TabsTrigger value="variables">
            <Tag className="h-4 w-4 mr-2" />
            Variables ({variables.length})
          </TabsTrigger>
          <TabsTrigger value="details">
            <Calendar className="h-4 w-4 mr-2" />
            Details
          </TabsTrigger>
        </TabsList>

        {/* Preview Tab */}
        <TabsContent value="preview" className="mt-4">
          <PreviewTab
            content={template.content}
            copiedContent={copiedContent}
            onCopy={onCopyContent}
          />
        </TabsContent>

        {/* Variables Tab */}
        <TabsContent value="variables" className="mt-4">
          <VariablesTab variables={variables} />
        </TabsContent>

        {/* Details Tab */}
        <TabsContent value="details" className="mt-4">
          <DetailsTab template={template} />
        </TabsContent>
      </Tabs>

      {/* Related Templates Section */}
      <RelatedTemplatesSection
        relatedTemplates={relatedTemplates}
        onTemplateClick={onRelatedTemplateClick}
      />
    </>
  );
};
