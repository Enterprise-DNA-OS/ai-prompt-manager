import { useState } from 'react';
import { useFilteredTechniques } from '@/hooks/techniques/useTechniques';
import { TechniqueCard } from '@/components/techniques/TechniqueCard';
import { TechniqueSearch } from '@/components/techniques/TechniqueSearch';
import { SectionLoader } from '@/components/common/LoadingStates';
import { PageHeader } from '@/components/common/PageHeader';

function Techniques() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState([]);

  const { data: techniques = [], isLoading } = useFilteredTechniques(
    searchQuery,
    selectedCategories,
    selectedDifficulties
  );

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Prompting Techniques"
        subtitle="Master the art of crafting effective prompts for AI interactions with these powerful techniques"
      />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 bg-white">
        {/* Search and Filters */}
        <TechniqueSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategories={selectedCategories}
          onCategoryChange={setSelectedCategories}
          selectedDifficulties={selectedDifficulties}
          onDifficultyChange={setSelectedDifficulties}
        />

        {/* Results */}
        {isLoading ? (
          <SectionLoader height="h-96" />
        ) : techniques.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg font-poppins">
              No techniques found matching your filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {techniques.map((technique) => (
              <TechniqueCard key={technique.id} technique={technique} />
            ))}
          </div>
        )}

        {/* Stats */}
        {techniques.length > 0 && (
          <div className="mt-12 text-center text-gray-600 font-poppins">
            <p>Showing {techniques.length} technique{techniques.length !== 1 ? 's' : ''}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Techniques;
