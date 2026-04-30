import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export function TechniqueCard({ technique }) {
  const getDifficultyStyle = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return { backgroundColor: '#f3f0ff', color: '#6654f5' };
      case 'intermediate':
        return { backgroundColor: '#f8f7ff', color: '#6654f5' };
      case 'advanced':
        return { backgroundColor: '#f9f3fd', color: '#ca5a8b' };
      default:
        return { backgroundColor: '#f5f5f5', color: '#666666' };
    }
  };

  const getCategoryBorderColor = (category) => {
    switch (category) {
      case 'core':
        return '#e9d5ff';
      case 'specialized':
        return '#ffe8c0';
      case 'advanced':
        return '#f9f3fd';
      case 'domain-specific':
        return '#f9f3fd';
      case 'optimization':
        return '#e9d5ff';
      default:
        return '#e5e7eb';
    }
  };

  const getCategoryLabel = (category) => {
    return category
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <Link to={`./${technique.slug}`}>
      <Card className="h-full transition-all hover:shadow-lg cursor-pointer border" style={{ borderColor: getCategoryBorderColor(technique.category) }}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <CardTitle className="text-lg font-poppins">{technique.title}</CardTitle>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs font-poppins">
              {getCategoryLabel(technique.category)}
            </Badge>
            <Badge className="text-xs font-poppins" style={getDifficultyStyle(technique.difficulty)}>
              {technique.difficulty.charAt(0).toUpperCase() + technique.difficulty.slice(1)}
            </Badge>
          </div>
          <CardDescription className="text-sm line-clamp-2 font-poppins">
            {technique.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-4 text-xs text-gray-600 font-poppins">
              <span>{technique.examples?.length || 0} examples</span>
              {technique.relatedTechniques?.length > 0 && (
                <span>{technique.relatedTechniques.length} related</span>
              )}
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="p-0 h-auto"
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
