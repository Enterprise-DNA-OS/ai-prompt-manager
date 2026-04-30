import React, { useMemo } from 'react';
import {
  BarChart, Code, Building, Users, Target, Briefcase,
  PenTool, Lightbulb, Database, BookOpen, Mail, Megaphone,
  ShieldCheck, Coins, FileText, Settings, Network, Copy,
  TrendingUp, Brain, MessageSquare
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from "@/lib/utils.ts";

const categoryConfig = {
  'Analytics & BI': { icon: BarChart },
  'Development': { icon: Code },
  'Business Strategy': { icon: Target },
  'Communication': { icon: MessageSquare },
  'Project Management': { icon: Settings },
  'Innovation': { icon: Lightbulb },
  'Team Leadership': { icon: Users },
  'AI & ML': { icon: Brain },
  'Marketing': { icon: Megaphone },
  'Sales': { icon: TrendingUp },
  'Finance': { icon: Coins },
  'Data Management': { icon: Database },
  'Research': { icon: BookOpen },
  'Content Creation': { icon: PenTool },
  'Email & Outreach': { icon: Mail },
  'HR & Recruitment': { icon: Briefcase },
  'Risk Management': { icon: ShieldCheck },
  'Documentation': { icon: FileText },
  'Networking': { icon: Network },
  'Operations': { icon: Building },
  'Uncategorized': { icon: Copy }
};

export const CategorySelector = ({ templates, selectedCategory, onCategoryChange }) => {
  const categories = useMemo(() => {
    const categoryCounts = templates.reduce((acc, template) => {
      const category = template.template_category || 'Uncategorized';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(categoryCounts)
      .filter(([_, count]) => count > 0)
      .map(([category, count]) => ({
        name: category,
        count,
        icon: (categoryConfig[category] || categoryConfig['Uncategorized']).icon
      }))
      .sort((a, b) => b.count - a.count);
  }, [templates]);

  if (categories.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Filter by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {categories.map(({ name, count, icon: Icon }) => (
          <Card
            key={name}
            className={cn(
              'cursor-pointer transition-all duration-200 overflow-hidden relative',
              'backdrop-blur-sm bg-white/50 dark:bg-gray-800/50',
              'border-gray-200/50 dark:border-gray-700/50',
              selectedCategory === name
                ? 'border-primary shadow-lg scale-[1.02]'
                : 'hover:border-primary/50 hover:shadow-md'
            )}
            onClick={() => onCategoryChange(name === selectedCategory ? null : name)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5" />
            <CardContent className="p-4 flex items-center gap-3 relative">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-purple-500 text-white shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm truncate">{name}</h3>
                <p className="text-xs text-muted-foreground">{count} templates</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
