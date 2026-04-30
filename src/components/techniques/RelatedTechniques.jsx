import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Link2 } from 'lucide-react';
import { techniquesMap } from "@/lib/techniques-data.ts";

export function RelatedTechniques({ relatedSlugs }) {
  if (!relatedSlugs || relatedSlugs.length === 0) {
    return null;
  }

  // Convert IDs to slugs and fetch techniques
  const relatedTechniques = relatedSlugs
    .map(slug => techniquesMap.get(slug))
    .filter(Boolean);

  if (relatedTechniques.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold flex items-center gap-2 font-poppins">
        <Link2 className="w-5 h-5" style={{ color: '#6654f5' }} />
        Related Techniques
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {relatedTechniques.map((technique) => (
          <Link key={technique.id} to={`./${technique.slug}`}>
            <Card className="h-full transition-all hover:shadow-md cursor-pointer">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-poppins">{technique.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-600 line-clamp-2 font-poppins">
                  {technique.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {technique.difficulty}
                  </Badge>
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
        ))}
      </div>
    </div>
  );
}
