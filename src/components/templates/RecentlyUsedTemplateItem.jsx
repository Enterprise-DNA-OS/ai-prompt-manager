import React, { useMemo, useCallback } from 'react';
import { Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from "@/lib/utils.ts";

/**
 * @typedef {Object} RecentlyUsedTemplateItemProps
 * @property {import('@/services/prompts').Prompt & { lastUsed: number }} template
 * @property {(template: import('@/services/prompts').Prompt) => void} onClick
 */

/**
 * RecentlyUsedTemplateItem Component
 *
 * Compact card for displaying a single recently used template.
 * Shows template name, category, description, and relative time since last use.
 *
 * @param {RecentlyUsedTemplateItemProps} props
 */
export const RecentlyUsedTemplateItem = ({ template, onClick }) => {
  const relativeTime = useMemo(() => {
    try {
      return formatDistanceToNow(new Date(template.lastUsed), { addSuffix: true });
    } catch (error) {
      return 'recently';
    }
  }, [template.lastUsed]);

  const handleClick = useCallback(() => {
    onClick(template);
  }, [template, onClick]);

  return (
    <Card
      className={cn(
        'flex-shrink-0 w-64 cursor-pointer transition-all duration-200',
        'hover:shadow-md hover:scale-[1.02] hover:border-primary/50',
        'bg-gradient-to-br from-primary/5 to-purple-500/5',
        'group'
      )}
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex flex-col gap-2">
          {/* Template Name */}
          <h3 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
            {template.title}
          </h3>

          {/* Category Badge */}
          {template.template_category && (
            <Badge
              variant="outline"
              className="w-fit text-xs px-2 py-0.5"
            >
              {template.template_category}
            </Badge>
          )}

          {/* Description - Optional */}
          {template.description && (
            <p className="text-xs text-muted-foreground line-clamp-2">
              {template.description}
            </p>
          )}

          {/* Last Used Time */}
          <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>Used {relativeTime}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
