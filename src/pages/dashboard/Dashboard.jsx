import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { QuickAccessGroups, PromptsList } from '@/components/dashboard';
import { CreatePromptSheet, CreateGroupSheet } from '@/components/modals';
import { PageHeader } from '@/components/common/PageHeader';
import { useGroups } from '@/hooks/groups';

const Dashboard = () => {
  const [isCreatePromptOpen, setIsCreatePromptOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const navigate = useNavigate();
  const { groups, isLoading: isLoadingGroups } = useGroups();
  const canCreatePrompt = true; // Always allow prompt creation

  const handleNewPromptClick = () => {
    setIsCreatePromptOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Dashboard"
        subtitle="Your personal space to create and manage AI prompts"
      />

      <div className="max-w-full mx-auto px-4 py-12 bg-white space-y-8">
        <div className="flex justify-end gap-2">
          <CreateGroupSheet
            trigger={
              <Button
                variant="outline"
                className="hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Plus className="mr-2 h-4 w-4" />
                New Group
              </Button>
            }
          />
          <Button
            onClick={handleNewPromptClick}
            className="bg-primary hover:bg-primary/90 transition-colors"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Prompt
          </Button>
        </div>

        <section className="mb-8">
          <h2 className="text-xl md:text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
            Quick Access Groups
          </h2>
          {isLoadingGroups ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <QuickAccessGroups groups={groups} />
          )}
        </section>

        <PromptsList
          onPromptClick={(prompt) => {
            setSelectedPrompt(prompt);
            navigate(`/app/prompts/${prompt.id}`);
          }}
          onCreatePrompt={handleNewPromptClick}
        />

        <CreatePromptSheet
          isOpen={isCreatePromptOpen}
          onOpenChange={setIsCreatePromptOpen}
          initialData={selectedPrompt}
        />
      </div>
    </div>
  );
};

export default Dashboard;