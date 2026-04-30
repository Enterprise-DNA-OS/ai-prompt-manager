import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Star, Copy, Sparkles, TrendingUp } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDistanceToNow } from 'date-fns';
import { cn } from "@/lib/utils.ts";

const CATEGORY_COLORS = {
  'Analytics & BI': 'border-l-blue-500',
  'Development': 'border-l-green-500',
  'Business Strategy': 'border-l-purple-500',
  'Communication': 'border-l-cyan-500',
  'Project Management': 'border-l-orange-500',
  'Innovation': 'border-l-yellow-500',
  'Team Leadership': 'border-l-indigo-500',
  'AI & ML': 'border-l-pink-500',
  'Marketing': 'border-l-red-500',
  'Sales': 'border-l-emerald-500',
  'Finance': 'border-l-teal-500',
  'Data Management': 'border-l-sky-500',
  'Research': 'border-l-violet-500',
  'Content Creation': 'border-l-fuchsia-500',
  'Email & Outreach': 'border-l-rose-500',
  'HR & Recruitment': 'border-l-amber-500',
  'Risk Management': 'border-l-lime-500',
  'Documentation': 'border-l-slate-500',
  'Networking': 'border-l-zinc-500',
  'Operations': 'border-l-stone-500',
  'Uncategorized': 'border-l-gray-500'
};

const TemplateCard = ({
  template,
  onPreview,
  onFavorite,
  onCopy,
  onQuickEdit,
  isFavorited = false,
  className
}) => {
  const handleQuickAction = (e, action) => {
    e.stopPropagation();
    action?.(template);
  };

  const handleCardClick = () => {
    onPreview?.(template);
  };

  // Determine if template is new (less than 7 days old)
  const isNew = React.useMemo(() => {
    if (!template.created_at) return false;
    const createdDate = new Date(template.created_at);
    const now = new Date();
    const diffInDays = (now - createdDate) / (1000 * 60 * 60 * 24);
    return diffInDays < 7;
  }, [template.created_at]);

  // Determine if template is popular (you can adjust threshold as needed)
  const isPopular = template.use_count > 10;

  const categoryColor = CATEGORY_COLORS[template.template_category || 'Uncategorized'] || 'border-l-gray-500';

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200 cursor-pointer",
        "backdrop-blur-sm bg-white/50 dark:bg-gray-800/50",
        "border-gray-200/50 dark:border-gray-700/50",
        "hover:shadow-lg hover:border-primary/20 hover:scale-[1.02]",
        "border-l-4",
        categoryColor,
        className
      )}
      onClick={handleCardClick}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <CardHeader className="pb-3 relative">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
              {template.title}
            </CardTitle>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <Badge
                variant="secondary"
                className="bg-gradient-to-br from-primary to-purple-500 text-primary-foreground border-0 text-xs"
              >
                {template.template_category || 'Uncategorized'}
              </Badge>
              {isNew && (
                <Badge
                  variant="secondary"
                  className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20 text-xs"
                >
                  New
                </Badge>
              )}
              {isPopular && (
                <Badge
                  variant="secondary"
                  className="bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20 text-xs flex items-center gap-1"
                >
                  <TrendingUp className="h-3 w-3" />
                  Popular
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Quick action buttons - visible on mobile, hover overlay on desktop */}
        <div className="absolute top-3 right-3 flex gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-background/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
            onClick={(e) => handleQuickAction(e, onPreview)}
            title="Preview"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 bg-background/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary",
              isFavorited && "text-yellow-500"
            )}
            onClick={(e) => handleQuickAction(e, onFavorite)}
            title={isFavorited ? "Remove from favorites" : "Add to favorites"}
          >
            <Star className={cn("h-4 w-4", isFavorited && "fill-yellow-400")} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-background/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
            onClick={(e) => handleQuickAction(e, onCopy)}
            title="Copy to prompts"
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-background/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
            onClick={(e) => handleQuickAction(e, onQuickEdit)}
            title="Quick edit"
          >
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pb-3 relative">
        <p className="text-sm text-muted-foreground line-clamp-3 group-hover:text-foreground transition-colors">
          {template.description || 'No description provided'}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between text-xs text-muted-foreground relative">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" title="Usage count">
            <Copy className="h-3.5 w-3.5" />
            <span>{template.use_count || 0}</span>
          </div>
          <div className="flex items-center gap-1" title="Favorites count">
            <Star className="h-3.5 w-3.5" />
            <span>{template.favorites_count || 0}</span>
          </div>
        </div>
        {template.created_at && (
          <span className="text-xs">
            {formatDistanceToNow(new Date(template.created_at), { addSuffix: true })}
          </span>
        )}
      </CardFooter>
    </Card>
  );
};

export { TemplateCard };
