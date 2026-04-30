import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { History, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PromptVersionComparison } from './PromptVersionComparison';

const PromptVersionHistory = ({ versions, currentVersion, onRestoreVersion }) => {
  const [selectedVersions, setSelectedVersions] = React.useState([]);
  const [showComparison, setShowComparison] = React.useState(false);

  const handleVersionSelect = (version) => {
    if (selectedVersions.find(v => v.id === version.id)) {
      setSelectedVersions(selectedVersions.filter(v => v.id !== version.id));
    } else if (selectedVersions.length < 2) {
      setSelectedVersions([...selectedVersions, version]);
    }
  };

  const handleCompare = () => {
    if (selectedVersions.length === 2) {
      setShowComparison(true);
    }
  };

  if (showComparison && selectedVersions.length === 2) {
    return (
      <PromptVersionComparison
        version1={selectedVersions[0]}
        version2={selectedVersions[1]}
        onClose={() => {
          setShowComparison(false);
          setSelectedVersions([]);
        }}
      />
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5" />
              Version History
            </CardTitle>
            <CardDescription>
              View and restore previous versions of this prompt
            </CardDescription>
          </div>
          {selectedVersions.length === 2 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleCompare}
              className="gap-2"
            >
              <ArrowLeftRight className="w-4 h-4" />
              Compare Selected
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-4">
            {versions.map((version, index) => (
              <div
                key={version.id}
                className={`p-4 rounded-lg border ${
                  version.version === currentVersion
                    ? 'bg-primary/10 border-primary'
                    : selectedVersions.find(v => v.id === version.id)
                    ? 'bg-secondary/20 border-secondary'
                    : 'bg-background border-border'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={!!selectedVersions.find(v => v.id === version.id)}
                      onChange={() => handleVersionSelect(version)}
                      disabled={
                        selectedVersions.length === 2 &&
                        !selectedVersions.find(v => v.id === version.id)
                      }
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <div>
                      <h4 className="font-medium">Version {version.version}</h4>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(version.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  {version.version !== currentVersion && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRestoreVersion(version)}
                      className="gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Restore
                    </Button>
                  )}
                </div>
                {version.changeDescription && (
                  <p className="text-sm text-muted-foreground mb-2">
                    {version.changeDescription}
                  </p>
                )}
                <div className="text-sm bg-muted p-2 rounded prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown
                    components={{
                      p: ({ node, ...props }) => <p className="mb-2" {...props} />,
                      h1: ({ node, ...props }) => <h1 className="text-base font-bold mb-2 mt-3" {...props} />,
                      h2: ({ node, ...props }) => <h2 className="text-sm font-semibold mb-1 mt-2" {...props} />,
                      h3: ({ node, ...props }) => <h3 className="text-xs font-semibold mb-1 mt-1" {...props} />,
                      ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-2 space-y-0.5" {...props} />,
                      ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-2 space-y-0.5" {...props} />,
                      li: ({ node, ...props }) => <li className="ml-2 text-xs" {...props} />,
                      code: ({ node, inline, ...props }) =>
                        inline ? (
                          <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono" {...props} />
                        ) : (
                          <code className="block bg-muted p-2 rounded mb-2 text-xs font-mono overflow-x-auto" {...props} />
                        ),
                      blockquote: ({ node, ...props }) => (
                        <blockquote className="border-l-4 border-primary pl-3 italic my-2 text-xs" {...props} />
                      ),
                      strong: ({ node, ...props }) => <strong className="font-semibold" {...props} />,
                      em: ({ node, ...props }) => <em className="italic" {...props} />,
                    }}
                  >
                    {version.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export { PromptVersionHistory };