import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';

const Favorites = () => {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Favorite Prompts"
        subtitle="Your collection of favorite prompts for quick access"
      />

      <div className="p-4 md:p-8 md:ml-0 ml-16">
        <div className="text-center py-12">
          <p className="text-muted-foreground">No favorites yet. Favorite prompts to see them here!</p>
        </div>
      </div>
    </div>
  );
};

export default Favorites;

