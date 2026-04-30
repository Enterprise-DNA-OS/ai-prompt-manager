import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from 'lucide-react';

const FeaturedTemplates = ({ templates, onTemplateClick, onCategoryFilter }) => {
  if (!templates || templates.length === 0) return null;

  const categories = [...new Set(templates.map(t => t.template_category))].slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/5 to-primary/10 rounded-lg blur-xl" />
        <div className="relative bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-primary/20 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Get Started with Curated Templates
            </h2>
          </div>
          <p className="text-muted-foreground">
            Explore professionally designed prompts across different categories to jumpstart your work. Fork any template to customize it for your needs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map(category => {
              const categoryLabel = category
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
              const count = templates.filter(t => t.template_category === category).length;

              return (
                <Button
                  key={category}
                  variant="outline"
                  onClick={() => onCategoryFilter?.(category)}
                  className="justify-between gap-2 hover:bg-primary/10 hover:border-primary/50 transition-all group"
                >
                  <span>{categoryLabel}</span>
                  <span className="text-xs bg-primary/10 text-primary rounded px-2 py-1 group-hover:bg-primary/20">
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export { FeaturedTemplates };
