import React from 'react';
import {
  BarChart, Code, Target, MessageSquare, Settings, Lightbulb,
  Users, Brain, Megaphone, TrendingUp, Coins, Database, BookOpen,
  PenTool, Mail, Briefcase, ShieldCheck, FileText, Network,
  Building, Copy
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";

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

const sizeConfig = {
  sm: { icon: 'h-3 w-3', badge: 'text-xs px-2 py-0.5 gap-1' },
  md: { icon: 'h-3.5 w-3.5', badge: 'text-sm px-2.5 py-1 gap-1.5' },
  lg: { icon: 'h-4 w-4', badge: 'text-base px-3 py-1.5 gap-2' }
};

export const TemplateCategoryBadge = ({
  category,
  size = 'md',
  className = ''
}) => {
  const config = categoryConfig[category] || categoryConfig['Uncategorized'];
  const Icon = config.icon;
  const sizes = sizeConfig[size];

  return (
    <Badge
      variant="secondary"
      className={`
        bg-gradient-to-br from-primary to-purple-500
        text-primary-foreground border-0
        inline-flex items-center
        ${sizes.badge}
        ${className}
      `}
    >
      <Icon className={sizes.icon} />
      <span>{category || 'Uncategorized'}</span>
    </Badge>
  );
};
