import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { highlightVariables } from './utils';

export const PreviewTab = ({ content, copiedContent, onCopy }) => (
  <div className="relative">
    <Button
      variant="ghost"
      size="sm"
      className="absolute top-2 right-2 z-10 bg-background/80 backdrop-blur-sm"
      onClick={onCopy}
    >
      {copiedContent ? (
        <>
          <Check className="h-4 w-4 mr-2" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </>
      )}
    </Button>

    <ScrollArea className="h-[400px] w-full rounded-md border bg-muted/30 p-4">
      <div className="prose prose-sm max-w-none dark:prose-invert">
        <ReactMarkdown
          components={{
            p: ({ node, ...props }) => <p className="mb-3" {...props} />,
            h1: ({ node, ...props }) => <h1 className="text-lg font-bold mb-3 mt-4" {...props} />,
            h2: ({ node, ...props }) => <h2 className="text-base font-semibold mb-2 mt-3" {...props} />,
            h3: ({ node, ...props }) => <h3 className="text-sm font-semibold mb-2 mt-2" {...props} />,
            ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-3 space-y-1" {...props} />,
            ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-3 space-y-1" {...props} />,
            li: ({ node, ...props }) => <li className="ml-2" {...props} />,
            code: ({ node, inline, ...props }) =>
              inline ? (
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
              ) : (
                <code className="block bg-muted p-3 rounded mb-3 text-xs font-mono overflow-x-auto" {...props} />
              ),
            blockquote: ({ node, ...props }) => (
              <blockquote className="border-l-4 border-primary pl-4 italic my-3" {...props} />
            ),
            strong: ({ node, ...props }) => <strong className="font-semibold" {...props} />,
            em: ({ node, ...props }) => <em className="italic" {...props} />,
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </ScrollArea>
  </div>
);
