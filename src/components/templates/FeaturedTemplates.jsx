import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Autoplay from 'embla-carousel-autoplay';
import { getFeaturedTemplates } from '@/services/templates';
import { QUERY_CONFIG } from "@/lib/query-config.ts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import { FeaturedTemplateItem } from './FeaturedTemplateItem';
import { getCategoryIcon, getCategoryGradient, getBadgeType } from './templateUtils';

export const FeaturedTemplates = ({ onPreview }) => {
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  const { data: templates = [], isLoading, error } = useQuery({
    queryKey: ['featured-templates'],
    queryFn: getFeaturedTemplates,
    ...QUERY_CONFIG.normal,
  });

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[300px] rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[300px] items-center justify-center rounded-xl border border-destructive/50 bg-destructive/10">
        <p className="text-sm text-destructive">
          Failed to load featured templates. Please try again later.
        </p>
      </div>
    );
  }

  if (!templates || templates.length === 0) {
    return null;
  }

  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      plugins={[autoplayPlugin.current]}
      className="w-full"
      onMouseEnter={() => autoplayPlugin.current.stop()}
      onMouseLeave={() => autoplayPlugin.current.play()}
    >
      <CarouselContent>
        {templates.map((template) => {
          const category = template.template_category || 'Uncategorized';
          const Icon = getCategoryIcon(category);
          const gradient = getCategoryGradient(category);
          const badge = getBadgeType(template);

          return (
            <CarouselItem key={template.id} className="md:basis-1/2 lg:basis-1/3">
              <FeaturedTemplateItem
                template={template}
                onPreview={onPreview}
                Icon={Icon}
                gradient={gradient}
                badge={badge}
              />
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious className="left-2" />
      <CarouselNext className="right-2" />
    </Carousel>
  );
};
