import { techniques, Technique } from '@/lib/techniques-data';

// Fetch all techniques
export const getTechniques = async (): Promise<Technique[]> => {
  // Simulate async operation
  return new Promise((resolve) => {
    setTimeout(() => resolve(techniques), 100);
  });
};

// Fetch single technique by slug
export const getTechnique = async (slug: string): Promise<Technique | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const technique = techniques.find(t => t.slug === slug);
      resolve(technique || null);
    }, 100);
  });
};

// Filter techniques
export const filterTechniques = async (
  query: string = '',
  categories: string[] = [],
  difficulties: string[] = []
): Promise<Technique[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = techniques;

      // Filter by search query
      if (query.trim()) {
        const lowerQuery = query.toLowerCase();
        filtered = filtered.filter(t =>
          t.title.toLowerCase().includes(lowerQuery) ||
          t.description.toLowerCase().includes(lowerQuery)
        );
      }

      // Filter by categories
      if (categories.length > 0) {
        filtered = filtered.filter(t => categories.includes(t.category));
      }

      // Filter by difficulties
      if (difficulties.length > 0) {
        filtered = filtered.filter(t => difficulties.includes(t.difficulty));
      }

      resolve(filtered);
    }, 100);
  });
};
