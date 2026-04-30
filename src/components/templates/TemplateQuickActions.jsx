import React, { useState } from 'react';
import { Eye, Star, Copy, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

/**
 * TemplateQuickActions Component
 *
 * Floating action bar for template cards with 4 quick action buttons.
 * Shows on hover (desktop) or always visible (mobile) with staggered animations.
 *
 * @typedef {Object} Template
 * @property {string} id - Template identifier
 * @property {string} title - Template title
 * @property {string} content - Template content to copy
 *
 * @typedef {Object} TemplateQuickActionsProps
 * @property {Template} template - The template object
 * @property {() => void} onPreview - Callback for preview action
 * @property {() => void} onFavorite - Callback for favorite toggle
 * @property {() => void} onCopy - Callback for copy action
 * @property {() => void} onQuickEdit - Callback for quick edit action
 * @property {boolean} isFavorited - Whether template is favorited
 */

/**
 * Individual action button with tooltip
 */
const ActionButton = ({
  icon: Icon,
  label,
  onClick,
  delay,
  isActive = false,
  activeClassName = ''
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClick}
          className={`
            h-6 w-6 rounded-full bg-white shadow-md
            hover:bg-primary/10 hover:text-primary
            transition-all duration-200
            ${isActive ? activeClassName : ''}
          `}
          style={{
            transitionDelay: `${delay}ms`,
          }}
        >
          <Icon className="h-3.5 w-3.5" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
};

/**
 * Main component
 */
export const TemplateQuickActions = ({
  template,
  onPreview,
  onFavorite,
  onCopy,
  onQuickEdit,
  isFavorited = false,
}) => {
  const [isCopying, setIsCopying] = useState(false);

  /**
   * Handle copy to clipboard with toast notification
   */
  const handleCopy = async (e) => {
    e.stopPropagation();

    if (isCopying) return;

    setIsCopying(true);

    try {
      await navigator.clipboard.writeText(template.content);
      toast.success('Template copied to clipboard!');
      onCopy?.();
    } catch (error) {
      console.error('Failed to copy:', error);
      toast.error('Failed to copy template');
    } finally {
      setTimeout(() => setIsCopying(false), 1000);
    }
  };

  /**
   * Stop event propagation for all actions
   */
  const stopPropagation = (callback) => (e) => {
    e.stopPropagation();
    callback?.();
  };

  return (
    <TooltipProvider delayDuration={300}>
      <div
        className="
          absolute top-2 right-2 z-10
          flex items-center gap-1
          opacity-0 group-hover:opacity-100
          md:opacity-0 md:group-hover:opacity-100
          max-md:opacity-100
          transition-opacity duration-200
        "
      >
        <ActionButton
          icon={Eye}
          label="Preview"
          onClick={stopPropagation(onPreview)}
          delay={0}
        />

        <ActionButton
          icon={Star}
          label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          onClick={stopPropagation(onFavorite)}
          delay={50}
          isActive={isFavorited}
          activeClassName="text-yellow-500 hover:text-yellow-600"
        />

        <ActionButton
          icon={Copy}
          label="Copy to clipboard"
          onClick={handleCopy}
          delay={100}
        />

        <ActionButton
          icon={Sparkles}
          label="Quick edit"
          onClick={stopPropagation(onQuickEdit)}
          delay={150}
        />
      </div>
    </TooltipProvider>
  );
};
