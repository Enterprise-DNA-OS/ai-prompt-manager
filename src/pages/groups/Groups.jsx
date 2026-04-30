import React from 'react';
import { useGroups } from '@/hooks/groups';
import { usePromptLimits } from '@/hooks/billing';
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';
import { GroupCard } from '@/components/groups';
import { useState } from 'react';
import { CreateGroupSheet } from '@/components/modals';
import { PageHeader } from '@/components/common/PageHeader';

const Groups = () => {
  const { groups, isLoading } = useGroups();
  const { promptCount, promptLimit, isSubscribed } = usePromptLimits();
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <p className="text-muted-foreground">Loading groups...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Groups"
        subtitle="Organize your prompts into groups for better management and collaboration"
      />

      <div className="max-w-full mx-auto px-4 py-12 bg-white space-y-8">
        <div className="flex justify-end">
          <CreateGroupSheet
            isOpen={isCreateGroupOpen}
            onOpenChange={setIsCreateGroupOpen}
            trigger={
              <Button
                className="bg-primary hover:bg-primary/90 transition-colors"
              >
                <Plus className="mr-2 h-4 w-4" />
                New Group
              </Button>
            }
          />
        </div>

        {groups.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No groups yet. Create your first group to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Groups;