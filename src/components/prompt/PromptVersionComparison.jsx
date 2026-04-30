import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ArrowLeftRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PromptVersionComparison = ({ version1, version2, onClose }) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ArrowLeftRight className="w-5 h-5" />
          Version Comparison
        </CardTitle>
        <CardDescription>
          Comparing version {version1.version} with version {version2.version}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="font-medium">Version {version1.version}</div>
            <div className="text-sm text-muted-foreground">
              {formatDistanceToNow(new Date(version1.createdAt), { addSuffix: true })}
            </div>
            <div className="bg-muted p-4 rounded-lg prose prose-sm max-w-none dark:prose-invert">
              <ReactMarkdown
                components={{
                  p: ({ node, ...props }) => <p className="mb-2" {...props} />,
                  h1: ({ node, ...props }) => <h1 className="text-base font-bold mb-2 mt-3" {...props} />,
                  h2: ({ node, ...props }) => <h2 className="text-sm font-semibold mb-1 mt-2" {...props} />,
                  h3: ({ node, ...props }) => <h3 className="text-xs font-semibold mb-1 mt-1" {...props} />,
                  ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-2 space-y-0.5" {...props} />,
                  ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-2 space-y-0.5" {...props} />,
                  li: ({ node, ...props }) => <li className="ml-2 text-sm" {...props} />,
                  code: ({ node, inline, ...props }) =>
                    inline ? (
                      <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono" {...props} />
                    ) : (
                      <code className="block bg-muted p-2 rounded mb-2 text-xs font-mono overflow-x-auto" {...props} />
                    ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote className="border-l-4 border-primary pl-3 italic my-2 text-sm" {...props} />
                  ),
                  strong: ({ node, ...props }) => <strong className="font-semibold" {...props} />,
                  em: ({ node, ...props }) => <em className="italic" {...props} />,
                }}
              >
                {version1.content}
              </ReactMarkdown>
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-medium">Version {version2.version}</div>
            <div className="text-sm text-muted-foreground">
              {formatDistanceToNow(new Date(version2.createdAt), { addSuffix: true })}
            </div>
            <div className="bg-muted p-4 rounded-lg prose prose-sm max-w-none dark:prose-invert">
              <ReactMarkdown
                components={{
                  p: ({ node, ...props }) => <p className="mb-2" {...props} />,
                  h1: ({ node, ...props }) => <h1 className="text-base font-bold mb-2 mt-3" {...props} />,
                  h2: ({ node, ...props }) => <h2 className="text-sm font-semibold mb-1 mt-2" {...props} />,
                  h3: ({ node, ...props }) => <h3 className="text-xs font-semibold mb-1 mt-1" {...props} />,
                  ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-2 space-y-0.5" {...props} />,
                  ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-2 space-y-0.5" {...props} />,
                  li: ({ node, ...props }) => <li className="ml-2 text-sm" {...props} />,
                  code: ({ node, inline, ...props }) =>
                    inline ? (
                      <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono" {...props} />
                    ) : (
                      <code className="block bg-muted p-2 rounded mb-2 text-xs font-mono overflow-x-auto" {...props} />
                    ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote className="border-l-4 border-primary pl-3 italic my-2 text-sm" {...props} />
                  ),
                  strong: ({ node, ...props }) => <strong className="font-semibold" {...props} />,
                  em: ({ node, ...props }) => <em className="italic" {...props} />,
                }}
              >
                {version2.content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="mt-4 w-full"
          onClick={onClose}
        >
          Close Comparison
        </Button>
      </CardContent>
    </Card>
  );
};

export { PromptVersionComparison };