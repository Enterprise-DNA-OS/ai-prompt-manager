import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, Copy } from 'lucide-react';

export function ExampleCard({ example, onTryIt }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg font-poppins">{example.title}</CardTitle>
            <CardDescription className="mt-1 font-poppins">{example.description}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Prompt */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm text-gray-700 font-poppins">Prompt:</h4>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-1"
              onClick={() => copyToClipboard(example.prompt)}
              title="Copy prompt"
            >
              <Copy className="w-4 h-4" style={{ color: '#6654f5' }} />
            </Button>
          </div>
          <div className="p-3 rounded border text-sm text-gray-800 max-h-32 overflow-y-auto font-mono" style={{ backgroundColor: '#f8f7ff', borderColor: '#e9d5ff' }}>
            {example.prompt}
          </div>
        </div>

        {/* Expected Output - Always visible */}
        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-gray-700 font-poppins">Expected Output:</h4>
          <div className="p-3 rounded border text-sm text-gray-800 max-h-24 overflow-y-auto font-mono" style={{ backgroundColor: '#f3f0ff', borderColor: '#e9d5ff' }}>
            {example.expectedOutput}
          </div>
        </div>

        {/* Explanation - Expandable */}
        <div className="space-y-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 font-semibold text-sm text-gray-700 hover:text-gray-900 font-poppins"
          >
            <ChevronDown
              className="w-4 h-4 transition-transform"
              style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', color: '#6654f5' }}
            />
            Why This Works
          </button>
          {isExpanded && (
            <div className="p-3 rounded border text-sm text-gray-800" style={{ backgroundColor: '#fffbf0', borderColor: '#ffe8c0' }}>
              {example.explanation}
            </div>
          )}
        </div>

        {/* Try It Button */}
        {onTryIt && (
          <Button
            variant="default"
            className="w-full font-poppins"
            onClick={() => onTryIt(example.prompt)}
          >
            Try This Example
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
