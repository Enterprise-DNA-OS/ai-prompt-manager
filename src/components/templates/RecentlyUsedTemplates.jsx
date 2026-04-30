import React, { useMemo, useCallback } from 'react';
import { Clock, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from "@/lib/utils.ts";
import { recentTemplatesStorage } from '@/utils/recentTemplatesStorage';
import { RecentlyUsedTemplatesList } from './RecentlyUsedTemplatesList';

/**
 * @typedef {Object} RecentlyUsedTemplatesProps
 * @property {import('@/services/prompts').Prompt[]} templates - All available templates for lookup
 * @property {(template: import('@/services/prompts').Prompt) => void} onPreview - Callback when template is clicked
 * @property {string} [className] - Optional additional CSS classes
 */

/**
 * RecentlyUsedTemplates Component
 *
 * Displays a horizontal scrollable list of recently used templates.
 * Only renders if the user has recent template history.
 * Manages state synchronization with localStorage and provides clear functionality.
 *
 * @param {RecentlyUsedTemplatesProps} props
 */
const RecentlyUsedTemplates = ({ templates, onPreview, className }) => {
  const [recentEntries, setRecentEntries] = React.useState(() => recentTemplatesStorage.get());

  // Listen for storage updates
  React.useEffect(() => {
    const handleStorageUpdate = () => {
      setRecentEntries(recentTemplatesStorage.get());
    };

    window.addEventListener('recentTemplatesUpdated', handleStorageUpdate);
    window.addEventListener('storage', handleStorageUpdate);

    return () => {
      window.removeEventListener('recentTemplatesUpdated', handleStorageUpdate);
      window.removeEventListener('storage', handleStorageUpdate);
    };
  }, []);

  // Build recent templates list by looking up full template data
  const recentTemplates = useMemo(() => {
    if (!templates || templates.length === 0) return [];

    return recentEntries
      .map(entry => {
        const template = templates.find(t => t.id === entry.templateId);
        return template ? { ...template, lastUsed: entry.timestamp } : null;
      })
      .filter(Boolean);
  }, [templates, recentEntries]);

  const handleClear = useCallback((e) => {
    e.stopPropagation();
    if (confirm('Clear all recent templates?')) {
      recentTemplatesStorage.clear();
    }
  }, []);

  const handleTemplateClick = useCallback((template) => {
    if (onPreview) {
      onPreview(template);
    }
  }, [onPreview]);

  // Don't render if no recent templates
  if (recentTemplates.length === 0) {
    return null;
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-lg font-semibold">Recently Used</h2>
          <Badge variant="secondary" className="text-xs">
            {recentTemplates.length}
          </Badge>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleClear}
          className="h-8 text-xs text-muted-foreground hover:text-foreground"
        >
          <X className="h-3.5 w-3.5 mr-1" />
          Clear
        </Button>
      </div>

      <RecentlyUsedTemplatesList
        templates={recentTemplates}
        onTemplateClick={handleTemplateClick}
      />
    </div>
  );
};

export { RecentlyUsedTemplates };
