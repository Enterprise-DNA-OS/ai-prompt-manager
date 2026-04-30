import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PromptsList } from "@/components/dashboard";
import { CreatePromptSheet } from "@/components/modals";
import { PageHeader } from '@/components/common/PageHeader';

const Library = () => {
  const navigate = useNavigate();
  const [isCreatePromptOpen, setIsCreatePromptOpen] = React.useState(false);
  const [selectedPrompt, setSelectedPrompt] = React.useState(null);
  const canAccessLibrary = true; // Always allow library access

  const handlePromptClick = (prompt) => {
    console.log('Library - Navigating to prompt:', prompt);
    if (!prompt || !prompt.id) {
      console.error('Library - Invalid prompt data:', prompt);
      return;
    }
    navigate(`/app/library/prompt/${prompt.id}`);
  };

  return (
    <div className="min-h-screen md:ml-0 ml-16">
      <PageHeader
        title="My Prompts Library"
        subtitle="Create, organize, and master your collection of AI prompts"
      />

      <div className="p-4 md:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>

          <Button
            onClick={() => setIsCreatePromptOpen(true)}
            className="bg-primary hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Prompt
          </Button>
        </div>

        <PromptsList onPromptClick={handlePromptClick} />
      </div>

      <CreatePromptSheet
        isOpen={isCreatePromptOpen}
        onOpenChange={setIsCreatePromptOpen}
        initialData={selectedPrompt}
      />
    </div>
  );
};

export default Library;