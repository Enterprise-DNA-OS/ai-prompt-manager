import React from 'react';
import { SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Star, Share2, Sparkles } from 'lucide-react';
import { cn } from "@/lib/utils.ts";

export const TemplatePreviewHeader = ({
  template,
  isFavorited,
  isFavoriteLoading,
  copiedUrl,
  isPending,
  onUseTemplate,
  onFavoriteToggle,
  onShare,
}) => {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <SheetTitle className="text-2xl line-clamp-2">
            {template.title}
          </SheetTitle>
          <SheetDescription className="mt-2 line-clamp-2">
            {template.description || 'No description provided'}
          </SheetDescription>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 mt-4">
        <Button
          onClick={onUseTemplate}
          className="flex-1 sm:flex-none"
          size="sm"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Use Template
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onFavoriteToggle}
          disabled={isPending || isFavoriteLoading}
          className={cn(isFavorited && 'text-yellow-500 border-yellow-500/50')}
        >
          <Star className={cn('h-4 w-4 mr-2', isFavorited && 'fill-yellow-400')} />
          {isFavorited ? 'Favorited' : 'Favorite'}
        </Button>
        <Button variant="outline" size="sm" onClick={onShare}>
          <Share2 className="h-4 w-4 mr-2" />
          {copiedUrl ? 'Copied!' : 'Share'}
        </Button>
      </div>
    </>
  );
};
