import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const FeaturedTemplateItem = ({
  template,
  onPreview,
  Icon,
  gradient,
  badge
}) => {
  const category = template.template_category || 'Uncategorized';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={() => onPreview(template)}
      className="group relative h-[300px] cursor-pointer overflow-hidden rounded-xl border bg-card transition-all hover:shadow-xl"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50 transition-opacity group-hover:opacity-70`} />

      <div className="relative flex h-full flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-background/80 backdrop-blur-sm">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="line-clamp-1 text-xl font-semibold tracking-tight">
                {template.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category}
              </p>
            </div>
          </div>
          {badge && (
            <Badge variant={badge.variant} className="shrink-0">
              {badge.label}
            </Badge>
          )}
        </div>

        <p className="line-clamp-4 flex-1 text-sm text-muted-foreground">
          {template.description || 'No description available'}
        </p>

        <div className="flex items-center justify-between gap-4 pt-2 border-t">
          <div className="flex gap-2">
            {template.tags?.slice(0, 3).map((tag, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {template.tags?.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{template.tags.length - 3}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3" />
            <span>{template.use_count || 0} uses</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.div>
  );
};
