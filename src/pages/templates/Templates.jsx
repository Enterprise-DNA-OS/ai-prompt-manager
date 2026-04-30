import React, { useMemo, useCallback, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Search, Heart } from 'lucide-react';
import { getTemplates } from '@/services/templates';
import { getFavorites, toggleFavorite } from '@/services/favorites';
import { QUERY_CONFIG } from "@/lib/query-config.ts";
import { PageHeader } from '@/components/common/PageHeader';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TemplateCard } from '@/components/templates/TemplateCard';
import { RecentlyUsedTemplates } from '@/components/templates/RecentlyUsedTemplates';
import { recentTemplatesStorage } from '@/utils/recentTemplatesStorage';
import { TemplatePreviewSheet } from '@/components/templates/TemplatePreviewSheet';
import { CreatePromptSheet } from '@/components/modals';
import { CategorySelector } from './components/CategorySelector';

const Templates = () => {
  const queryClient = useQueryClient();

  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTab, setSelectedTab] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isCreatePromptOpen, setIsCreatePromptOpen] = useState(false);
  const [templateForCreation, setTemplateForCreation] = useState(null);

  // Fetch templates with static caching
  const { data: templates = [], isLoading, error } = useQuery({
    queryKey: ['templates'],
    queryFn: getTemplates,
    ...QUERY_CONFIG.static,
  });

  // Fetch favorites
  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites,
    ...QUERY_CONFIG.normal,
  });

  // Create a Set of favorite IDs for quick lookup
  const favoriteIds = useMemo(() => {
    return new Set(favorites.map(fav => fav.prompt_id));
  }, [favorites]);

  // Toggle favorite mutation
  const toggleFavoriteMutation = useMutation({
    mutationFn: toggleFavorite,
    onSuccess: (wasAdded) => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      toast.success(wasAdded ? 'Added to favorites' : 'Removed from favorites');
    },
    onError: (error) => {
      toast.error(`Failed to update favorite: ${error.message}`);
    },
  });

  // Filter templates based on all criteria
  const filteredTemplates = useMemo(() => {
    let filtered = templates;

    // Tab filtering
    if (selectedTab === 'favorites') {
      filtered = filtered.filter(template => favoriteIds.has(template.id));
    } else if (selectedTab === 'recent') {
      const recentEntries = recentTemplatesStorage.get();
      const recentIds = new Set(recentEntries.map(entry => entry.templateId));
      filtered = filtered.filter(template => recentIds.has(template.id));
      // Sort by most recent
      filtered = filtered.sort((a, b) => {
        const aEntry = recentEntries.find(e => e.templateId === a.id);
        const bEntry = recentEntries.find(e => e.templateId === b.id);
        return (bEntry?.timestamp || 0) - (aEntry?.timestamp || 0);
      });
    }

    // Search filtering
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(template =>
        template.title?.toLowerCase().includes(query) ||
        template.description?.toLowerCase().includes(query) ||
        template.template_category?.toLowerCase().includes(query)
      );
    }

    // Category filtering
    if (selectedCategory) {
      filtered = filtered.filter(template =>
        (template.template_category || 'Uncategorized') === selectedCategory
      );
    }

    return filtered;
  }, [templates, selectedTab, searchQuery, selectedCategory, favoriteIds]);

  // Handlers
  const handlePreview = useCallback((template) => {
    setSelectedTemplate(template);
    setIsPreviewOpen(true);
  }, []);

  const handleFavorite = useCallback((template) => {
    toggleFavoriteMutation.mutate(template.id);
  }, [toggleFavoriteMutation]);

  const handleCopy = useCallback(async (template) => {
    try {
      await navigator.clipboard.writeText(template.content || '');
      toast.success('Template content copied to clipboard');
    } catch (error) {
      toast.error('Failed to copy content');
    }
  }, []);

  const handleQuickEdit = useCallback((template) => {
    setTemplateForCreation({
      ...template,
      title: template.title + ' (Copy)',
      is_template: false
    });
    setIsCreatePromptOpen(true);
  }, []);

  const handleUseTemplate = useCallback((template) => {
    // Track usage
    recentTemplatesStorage.add(template.id);

    // Open create prompt sheet
    setTemplateForCreation({
      ...template,
      title: template.title + ' (Copy)',
      is_template: false
    });
    setIsPreviewOpen(false);
    setIsCreatePromptOpen(true);
  }, []);

  const handleTabChange = useCallback((value) => {
    setSelectedTab(value);
    setSelectedCategory(null); // Reset category when switching tabs
  }, []);

  if (error) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 font-semibold">Error loading templates</p>
          <p className="text-sm mt-2">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Prompt Templates"
        subtitle="Use professionally designed templates to create powerful prompts faster"
      />

      <div className="max-w-full mx-auto px-4 py-8 space-y-8">
        {/* Search Bar */}
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search templates by name, description, or category..."
            className="pl-10 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="all">All Templates</TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="recent" className="flex items-center gap-2">
              Recent
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Recently Used Widget - conditional */}
        {selectedTab === 'all' && !searchQuery && (
          <RecentlyUsedTemplates
            templates={templates}
            onPreview={handlePreview}
          />
        )}

        {/* Category Grid */}
        <CategorySelector
          templates={templates}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Template Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-pulse">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded-lg" />
            ))}
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {selectedTab === 'favorites'
                ? 'No favorite templates yet. Star templates to see them here!'
                : selectedTab === 'recent'
                ? 'No recently used templates. Start using templates to see them here!'
                : 'No templates found matching your criteria.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onPreview={handlePreview}
                onFavorite={handleFavorite}
                onCopy={handleCopy}
                onQuickEdit={handleQuickEdit}
                isFavorited={favoriteIds.has(template.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <TemplatePreviewSheet
        template={selectedTemplate}
        isOpen={isPreviewOpen}
        onOpenChange={setIsPreviewOpen}
        onUseTemplate={handleUseTemplate}
      />

      {/* Create Prompt Sheet */}
      <CreatePromptSheet
        isOpen={isCreatePromptOpen}
        onOpenChange={(open) => {
          setIsCreatePromptOpen(open);
          if (!open) setTemplateForCreation(null);
        }}
        initialData={templateForCreation}
      />
    </div>
  );
};

export default Templates;
