import { useState } from 'react';
import { Star, Search, Trash2, FileText, Sparkles, Heart, Clock } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { EmptyState } from '@/components/common/LoadingStates';
import { usePrompts } from '@/hooks/prompts';
import { toggleFavorite } from '@/services/favorites';
import { useQuery } from "@tanstack/react-query";
import { getTemplates } from '@/services/templates';
import { queryClient } from "@/lib/react-query.ts";
import { toast } from "sonner";
import { deletePrompt } from '@/services/prompts';

const PromptItem = ({ prompt, onClick }) => {
  const handleClick = () => {
    console.log('PromptItem - Clicked prompt:', prompt);
    onClick(prompt);
  };

  const handleFavorite = async (e) => {
    e.stopPropagation();
    try {
      await toggleFavorite(prompt.id);
      queryClient.invalidateQueries({ queryKey: ['prompts'] });
      toast.success(prompt.starred ? "Removed from favorites" : "Added to favorites");
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error("Failed to update favorite status");
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this prompt? This action cannot be undone.')) {
      try {
        await deletePrompt(prompt.id);
        queryClient.invalidateQueries({ queryKey: ['prompts'] });
        toast.success("Prompt deleted successfully");
      } catch (error) {
        console.error('Error deleting prompt:', error);
        toast.error("Failed to delete prompt");
      }
    }
  };

  return (
    <li
      onClick={handleClick}
      className="group bg-gradient-to-r from-card/95 to-card/80 hover:from-card hover:to-card/90 backdrop-blur-sm p-2 md:p-4 rounded-lg border border-border shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-between cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <span className="text-2xl group-hover:scale-110 transition-transform">{prompt.icon || '📝'}</span>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm md:text-base font-medium text-card-foreground group-hover:text-card-foreground/90 transition-colors truncate">
            {prompt.title}
          </h3>
          {prompt.content && (
            <p className="text-xs text-muted-foreground/70 mt-1 line-clamp-1">
              {prompt.content.length > 100
                ? `${prompt.content.substring(0, 100)}...`
                : prompt.content}
            </p>
          )}
          <p className="text-xs md:text-sm text-muted-foreground mt-1 truncate">
            {prompt.lastUsed ? `Last used ${prompt.lastUsed}` : prompt.updated_at ? `Last updated ${new Date(prompt.updated_at).toLocaleDateString()}` : 'Recently added'}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFavorite}
          className={`${prompt.starred ? 'text-yellow-400' : 'text-muted-foreground'} hover:text-yellow-400 transition-colors`}
        >
          <Star className={`h-5 w-5 ${prompt.starred ? 'fill-current' : ''}`} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="text-muted-foreground hover:text-destructive transition-colors"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
    </li>
  );
};

const getEmptyStateConfig = (category) => {
  const configs = {
    recent: {
      icon: Clock,
      title: 'No recent prompts',
      message: 'Start creating prompts to see your most recently used ones here. Your workflow begins with your first prompt!',
      actionLabel: 'Create Your First Prompt'
    },
    favorites: {
      icon: Heart,
      title: 'No favorites yet',
      message: 'Mark prompts as favorites by clicking the star icon. Your starred prompts will appear here for quick access.',
      actionLabel: 'Browse My Prompts',
      hideAction: true
    },
    owned: {
      icon: FileText,
      title: 'No prompts yet',
      message: 'Get started by creating your first prompt. Build a library of reusable prompts to streamline your workflow and boost productivity.',
      actionLabel: 'Create Your First Prompt'
    },
    templates: {
      icon: Sparkles,
      title: 'No templates available',
      message: 'Template prompts will appear here once they become available. Check back soon for pre-built templates to jumpstart your projects.',
      actionLabel: null,
      hideAction: true
    }
  };

  return configs[category] || configs.owned;
};

const PromptsList = ({ onPromptClick, onCreatePrompt }) => {
  const { data: userPrompts, isLoading: isLoadingPrompts, error: promptsError } = usePrompts();
  const { data: templates, isLoading: isLoadingTemplates, error: templatesError } = useQuery({
    queryKey: ['templates'],
    queryFn: getTemplates
  });
  const [searchTerm, setSearchTerm] = useState('');

  if (isLoadingPrompts || isLoadingTemplates) {
    return <div className="text-muted-foreground">Loading prompts...</div>;
  }

  if (promptsError || templatesError) {
    return <div className="text-destructive">Error loading prompts: {(promptsError || templatesError).message}</div>;
  }

  const filteredPrompts = userPrompts.filter(prompt => 
    prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prompt.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categorizedPrompts = {
    recent: filteredPrompts.slice(0, 10),
    favorites: filteredPrompts.filter(p => p.starred),
    owned: filteredPrompts,
    templates: templates || []
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-foreground">All Prompts</h2>
        <div className="w-full max-w-md relative ml-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary/70" />
          <Input
            type="search"
            placeholder="Search through prompts by title or content..."
            className="pl-10 bg-primary/5 hover:bg-primary/10 text-foreground border-primary/20 hover:border-primary/40 placeholder:text-primary/50 focus:border-primary focus:ring-primary transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="recent" className="w-full">
        <TabsList className="w-full justify-start bg-card/20 backdrop-blur-sm border-border/20">
          <TabsTrigger
            value="recent"
            className="text-foreground data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            Recent
          </TabsTrigger>
          <TabsTrigger
            value="favorites"
            className="text-foreground data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            Favorites
          </TabsTrigger>
          <TabsTrigger
            value="owned"
            className="text-foreground data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            My Prompts
          </TabsTrigger>
          <TabsTrigger
            value="templates"
            className="text-foreground data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            Templates
          </TabsTrigger>
        </TabsList>

        {Object.entries(categorizedPrompts).map(([category, categoryPrompts]) => {
          const emptyConfig = getEmptyStateConfig(category);

          return (
            <TabsContent key={category} value={category}>
              <ScrollArea className="h-[800px]">
                {categoryPrompts.length === 0 ? (
                  <EmptyState
                    icon={emptyConfig.icon}
                    title={emptyConfig.title}
                    message={emptyConfig.message}
                    actionLabel={emptyConfig.actionLabel}
                    onAction={!emptyConfig.hideAction && onCreatePrompt ? onCreatePrompt : undefined}
                  />
                ) : (
                  <ul className="space-y-4">
                    {categoryPrompts.map((prompt) => (
                      <PromptItem
                        key={prompt.id}
                        prompt={prompt}
                        onClick={onPromptClick}
                      />
                    ))}
                  </ul>
                )}
              </ScrollArea>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
};

export { PromptsList };