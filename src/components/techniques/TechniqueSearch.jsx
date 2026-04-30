import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import { Search, ChevronDown, X } from 'lucide-react';
import { categories, difficulties } from "@/lib/techniques-data.ts";

export function TechniqueSearch({
  searchQuery,
  onSearchChange,
  selectedCategories,
  onCategoryChange,
  selectedDifficulties,
  onDifficultyChange
}) {
  const [isOpen, setIsOpen] = useState(false);

  const hasActiveFilters = selectedCategories.length > 0 || selectedDifficulties.length > 0;

  const clearFilters = () => {
    onCategoryChange([]);
    onDifficultyChange([]);
    onSearchChange('');
  };

  return (
    <div className="space-y-4 mb-6">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#6654f5]" />
        <Input
          placeholder="Search techniques..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 border-[#6654f5] focus:ring-[#6654f5] font-poppins"
        />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Category Filter */}
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 border-[#6654f5] text-[#6654f5] hover:bg-blue-50 font-poppins">
              Category
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48 bg-white">
            <DropdownMenuLabel className="font-poppins">Filter by category</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {categories.map((category) => (
              <DropdownMenuCheckboxItem
                key={category.value}
                checked={selectedCategories.includes(category.value)}
                onCheckedChange={() => {
                  if (selectedCategories.includes(category.value)) {
                    onCategoryChange(
                      selectedCategories.filter(c => c !== category.value)
                    );
                  } else {
                    onCategoryChange([...selectedCategories, category.value]);
                  }
                }}
              >
                {category.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Difficulty Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 border-[#6654f5] text-[#6654f5] hover:bg-blue-50 font-poppins">
              Difficulty
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48 bg-white">
            <DropdownMenuLabel className="font-poppins">Filter by difficulty</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {difficulties.map((difficulty) => (
              <DropdownMenuCheckboxItem
                key={difficulty.value}
                checked={selectedDifficulties.includes(difficulty.value)}
                onCheckedChange={() => {
                  if (selectedDifficulties.includes(difficulty.value)) {
                    onDifficultyChange(
                      selectedDifficulties.filter(d => d !== difficulty.value)
                    );
                  } else {
                    onDifficultyChange([...selectedDifficulties, difficulty.value]);
                  }
                }}
              >
                {difficulty.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="gap-1 text-gray-600"
          >
            <X className="w-4 h-4" />
            Clear filters
          </Button>
        )}
      </div>

      {/* Active Filter Tags */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedCategories.map((cat) => {
            const label = categories.find(c => c.value === cat)?.label;
            return (
              <div
                key={cat}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm"
                style={{ backgroundColor: '#f3f0ff', color: '#6654f5' }}
              >
                {label}
                <button
                  onClick={() =>
                    onCategoryChange(selectedCategories.filter(c => c !== cat))
                  }
                  style={{ color: '#6654f5' }}
                  className="hover:opacity-70"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
          {selectedDifficulties.map((diff) => {
            const label = difficulties.find(d => d.value === diff)?.label;
            return (
              <div
                key={diff}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm"
                style={{ backgroundColor: '#f9f3fd', color: '#ca5a8b' }}
              >
                {label}
                <button
                  onClick={() =>
                    onDifficultyChange(selectedDifficulties.filter(d => d !== diff))
                  }
                  style={{ color: '#ca5a8b' }}
                  className="hover:opacity-70"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
