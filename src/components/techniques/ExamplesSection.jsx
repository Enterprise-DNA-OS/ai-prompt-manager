import { ExampleCard } from './ExampleCard';
import { BookOpen } from 'lucide-react';

export function ExamplesSection({ technique, onTryExample }) {
  if (!technique.examples || technique.examples.length === 0) {
    return (
      <div className="text-center py-8">
        <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-600 font-poppins">No examples available for this technique yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-gray-700 font-poppins">
        Here are practical examples showing how to use {technique.title}:
      </p>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
        {technique.examples.map((example) => (
          <ExampleCard
            key={example.id}
            example={example}
            onTryIt={onTryExample}
          />
        ))}
      </div>
    </div>
  );
}
