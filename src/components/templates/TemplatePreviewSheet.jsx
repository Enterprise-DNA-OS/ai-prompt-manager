import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Sheet, SheetContent, SheetHeader } from '@/components/ui/sheet';
import { toast } from 'sonner';
import { getRelatedTemplates, incrementTemplateUsage } from '@/services/templates';
import { toggleFavorite, isFavorite } from '@/services/favorites';
import { TemplatePreviewHeader } from './TemplatePreviewHeader';
import { TemplatePreviewContent } from './TemplatePreviewContent';

const TemplatePreviewSheet = ({ template, isOpen, onOpenChange, onUseTemplate }) => {
  const [copiedContent, setCopiedContent] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const queryClient = useQueryClient();

  // Fetch favorite status
  const { data: isFavorited = false, isLoading: isFavoriteLoading } = useQuery({
    queryKey: ['favorite-status', template?.id],
    queryFn: () => isFavorite(template.id),
    enabled: !!template?.id && isOpen,
    staleTime: 30000,
  });

  // Fetch related templates
  const { data: relatedTemplates = [], isLoading: isRelatedLoading } = useQuery({
    queryKey: ['related-templates', template?.id],
    queryFn: () => getRelatedTemplates(template.id, 6),
    enabled: !!template?.id && isOpen,
    staleTime: 300000, // 5 minutes
  });

  // Toggle favorite mutation
  const toggleFavoriteMutation = useMutation({
    mutationFn: () => toggleFavorite(template.id),
    onSuccess: (wasAdded) => {
      queryClient.invalidateQueries({ queryKey: ['favorite-status', template.id] });
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      toast.success(wasAdded ? 'Added to favorites' : 'Removed from favorites');
    },
    onError: (error) => {
      toast.error(`Failed to update favorite: ${error.message}`);
    },
  });

  const handleCopyContent = async () => {
    if (!template?.content) return;

    try {
      await navigator.clipboard.writeText(template.content);
      setCopiedContent(true);
      toast.success('Template content copied to clipboard');
      setTimeout(() => setCopiedContent(false), 2000);
    } catch (error) {
      toast.error('Failed to copy content');
    }
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/templates/${template.id}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      toast.success('Template URL copied to clipboard');
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch (error) {
      toast.error('Failed to copy URL');
    }
  };

  const handleFavoriteToggle = () => {
    if (!template?.id) return;
    toggleFavoriteMutation.mutate();
  };

  const handleUseTemplate = () => {
    if (!template) return;

    // Increment usage count
    incrementTemplateUsage(template.id).catch(console.error);

    // Call the parent handler
    onUseTemplate?.(template);
  };

  const handleRelatedTemplateClick = (relatedTemplate) => {
    // Replace current template with the clicked one
    onUseTemplate?.(relatedTemplate);
  };

  if (!template) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-3xl overflow-y-auto">
        <SheetHeader>
          <TemplatePreviewHeader
            template={template}
            isFavorited={isFavorited}
            isFavoriteLoading={isFavoriteLoading}
            copiedUrl={copiedUrl}
            isPending={toggleFavoriteMutation.isPending}
            onUseTemplate={handleUseTemplate}
            onFavoriteToggle={handleFavoriteToggle}
            onShare={handleShare}
          />
        </SheetHeader>

        <TemplatePreviewContent
          template={template}
          copiedContent={copiedContent}
          relatedTemplates={relatedTemplates}
          onCopyContent={handleCopyContent}
          onRelatedTemplateClick={handleRelatedTemplateClick}
        />
      </SheetContent>
    </Sheet>
  );
};

export { TemplatePreviewSheet };
