import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Star, TrendingUp } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { DIFFICULTY_COLORS, DIFFICULTY_LEVELS } from './utils';

export const DetailsTab = ({ template }) => {
  const difficultyLevel = template.difficulty_level || 'beginner';
  const difficultyColor = DIFFICULTY_COLORS[difficultyLevel] || DIFFICULTY_COLORS.beginner;
  const difficultyLabel = DIFFICULTY_LEVELS[difficultyLevel] || 'Beginner';

  return (
    <ScrollArea className="h-[400px]">
      <div className="space-y-6">
        {/* Category & Tags */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Category</h4>
          <Badge variant="secondary" className="bg-gradient-to-br from-primary to-purple-500 text-primary-foreground border-0">
            {template.template_category || 'Uncategorized'}
          </Badge>
        </div>

        {template.tags && template.tags.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {template.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Difficulty Level */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Difficulty Level</h4>
          <Badge className={difficultyColor}>
            {difficultyLabel}
          </Badge>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Created
            </h4>
            <p className="text-sm text-muted-foreground">
              {template.created_at
                ? format(new Date(template.created_at), 'MMM dd, yyyy')
                : 'Unknown'}
            </p>
            <p className="text-xs text-muted-foreground">
              {template.created_at
                ? formatDistanceToNow(new Date(template.created_at), {
                    addSuffix: true,
                  })
                : ''}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Updated
            </h4>
            <p className="text-sm text-muted-foreground">
              {template.updated_at
                ? format(new Date(template.updated_at), 'MMM dd, yyyy')
                : 'Unknown'}
            </p>
            <p className="text-xs text-muted-foreground">
              {template.updated_at
                ? formatDistanceToNow(new Date(template.updated_at), {
                    addSuffix: true,
                  })
                : ''}
            </p>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Usage Statistics</h4>
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {template.use_count || 0}
                    </p>
                    <p className="text-xs text-muted-foreground">Times used</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-yellow-500/10">
                    <Star className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {template.favorites_count || 0}
                    </p>
                    <p className="text-xs text-muted-foreground">Favorites</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};
