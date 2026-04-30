import { 
  HomeIcon, 
  BookOpenIcon, 
  LayersIcon, 
  UsersIcon,
  StarIcon,
  LayoutTemplateIcon,
  Globe2Icon,
  GitBranchIcon,
  Link2Icon,
  WandIcon,
  MessageSquareIcon,
  VideoIcon,
  HelpCircleIcon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { 
  Library, Groups, Favorites, Templates, Batches,
  Community, Chains, Dashboard, Techniques, WhyFree
} from "@/pages";

export const getNavItems = () => [
  {
    title: "Home",
    to: "dashboard",
    icon: <HomeIcon className="h-4 w-4" />,
    component: Dashboard,
    color: "from-primary to-primary/80"
  },
  {
    title: "Library",
    to: "library",
    icon: <BookOpenIcon className="h-4 w-4" />,
    component: Library,
    color: "from-success to-success/80",
    dynamicRoutes: true
  },
  {
    title: "Groups",
    to: "groups",
    icon: <UsersIcon className="h-4 w-4" />,
    component: Groups,
    color: "from-secondary to-warning",
    dynamicRoutes: true
  },
  {
    title: "Chains",
    to: "chains",
    icon: <GitBranchIcon className="h-4 w-4" />,
    component: Chains,
    color: "from-primary to-brand-pink",
    dynamicRoutes: false
  },
  {
    title: "Community",
    to: "community",
    icon: <Globe2Icon className="h-4 w-4" />,
    component: Community,
    color: "from-secondary to-secondary/80"
  },
  {
    title: "Favorites",
    to: "favourites",
    icon: <StarIcon className="h-4 w-4" />,
    component: Favorites,
    color: "from-brand-yellow to-secondary"
  },
  {
    title: "Templates",
    to: "templates",
    icon: <LayoutTemplateIcon className="h-4 w-4" />,
    component: Templates,
    color: "from-brand-pink to-brand-pink/80"
  },
  {
    title: "Techniques",
    to: "techniques",
    icon: <WandIcon className="h-4 w-4" />,
    component: Techniques,
    color: "from-primary to-brand-pink"
  },
  {
    title: "Tutorial",
    to: "https://www.loom.com/share/952fd364c4c945ce8b6218b1cefd9915",
    icon: <VideoIcon className="h-4 w-4" />,
    external: true,
    color: "from-destructive to-brand-pink"
  },
  {
    title: "Why Free?",
    to: "why-free",
    icon: <HelpCircleIcon className="h-4 w-4" />,
    component: WhyFree,
    color: "from-primary to-primary/70"
  }
];