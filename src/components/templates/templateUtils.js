import {
  Sparkles, TrendingUp, Brain, MessageSquare, BarChart, Code,
  Building, Users, Target, Briefcase, Lightbulb, Database,
  BookOpen, Mail, Megaphone, ShieldCheck, Coins, FileText,
  Settings, Network, PenTool
} from 'lucide-react';

export const categoryIcons = {
  'Analytics & BI': BarChart,
  'Development': Code,
  'Business Strategy': Target,
  'Communication': MessageSquare,
  'Project Management': Settings,
  'Innovation': Lightbulb,
  'Team Leadership': Users,
  'AI & ML': Brain,
  'Marketing': Megaphone,
  'Sales': TrendingUp,
  'Finance': Coins,
  'Data Management': Database,
  'Research': BookOpen,
  'Content Creation': PenTool,
  'Email & Outreach': Mail,
  'HR & Recruitment': Briefcase,
  'Risk Management': ShieldCheck,
  'Documentation': FileText,
  'Networking': Network,
  'Operations': Building,
  'Uncategorized': Sparkles
};

export const categoryGradients = {
  'Analytics & BI': 'from-blue-500/20 to-cyan-500/20',
  'Development': 'from-purple-500/20 to-pink-500/20',
  'Business Strategy': 'from-orange-500/20 to-red-500/20',
  'Communication': 'from-green-500/20 to-emerald-500/20',
  'Project Management': 'from-slate-500/20 to-gray-500/20',
  'Innovation': 'from-yellow-500/20 to-amber-500/20',
  'Team Leadership': 'from-indigo-500/20 to-blue-500/20',
  'AI & ML': 'from-violet-500/20 to-purple-500/20',
  'Marketing': 'from-pink-500/20 to-rose-500/20',
  'Sales': 'from-emerald-500/20 to-teal-500/20',
  'Finance': 'from-amber-500/20 to-yellow-500/20',
  'Data Management': 'from-cyan-500/20 to-blue-500/20',
  'Research': 'from-teal-500/20 to-cyan-500/20',
  'Content Creation': 'from-fuchsia-500/20 to-purple-500/20',
  'Email & Outreach': 'from-sky-500/20 to-blue-500/20',
  'HR & Recruitment': 'from-rose-500/20 to-pink-500/20',
  'Risk Management': 'from-red-500/20 to-orange-500/20',
  'Documentation': 'from-gray-500/20 to-slate-500/20',
  'Networking': 'from-lime-500/20 to-green-500/20',
  'Operations': 'from-stone-500/20 to-neutral-500/20',
  'Uncategorized': 'from-gray-400/20 to-gray-600/20'
};

export const getBadgeType = (template) => {
  if (!template) return null;

  const createdDate = new Date(template.created_at);
  const daysSinceCreated = (Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24);

  if (daysSinceCreated < 7) {
    return { label: 'New', variant: 'default' };
  }

  if (template.use_count > 100) {
    return { label: 'Popular', variant: 'secondary' };
  }

  if (template.is_editors_choice) {
    return { label: "Editor's Choice", variant: 'default' };
  }

  if (template.is_trending) {
    return { label: 'Trending', variant: 'secondary' };
  }

  return null;
};

export const getCategoryIcon = (category) => {
  return categoryIcons[category] || categoryIcons['Uncategorized'];
};

export const getCategoryGradient = (category) => {
  return categoryGradients[category] || categoryGradients['Uncategorized'];
};
