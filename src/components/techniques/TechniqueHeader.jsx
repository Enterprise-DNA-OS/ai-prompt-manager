import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Share2 } from 'lucide-react';

export function TechniqueHeader({ technique, isFavorited, onFavoriteToggle, onShare }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-blue-50 text-[#6654f5]';
      case 'intermediate':
        return 'bg-purple-50 text-[#6654f5]';
      case 'advanced':
        return 'bg-red-50 text-[#ca5a8b]';
      default:
        return 'bg-gray-50 text-gray-800';
    }
  };

  const getCategoryLabel = (category) => {
    return category
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="mb-8 border-b pb-8">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-3 font-poppins text-[#0b0c18]">{technique.title}</h1>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="font-poppins">
              {getCategoryLabel(technique.category)}
            </Badge>
            <Badge className={getDifficultyColor(technique.difficulty) + ' font-poppins'}>
              {technique.difficulty.charAt(0).toUpperCase() + technique.difficulty.slice(1)}
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onFavoriteToggle}
            className="gap-2 border-[#6654f5] text-[#6654f5] hover:bg-blue-50 font-poppins"
          >
            <Heart
              className="w-4 h-4"
              fill={isFavorited ? '#ca5a8b' : 'none'}
              color={isFavorited ? '#ca5a8b' : '#6654f5'}
            />
            {isFavorited ? 'Saved' : 'Save'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onShare}
            className="gap-2 border-[#6654f5] text-[#6654f5] hover:bg-blue-50 font-poppins"
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>
      </div>
      <p className="text-lg text-gray-700 font-poppins text-[#0b0c18]">{technique.description}</p>
    </div>
  );
}
