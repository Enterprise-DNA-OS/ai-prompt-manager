import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowLeft, Copy, Star, Edit } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useCallback } from "react";
import ReactMarkdown from 'react-markdown';
import { toggleFavorite } from "@/services/favorites";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase.ts";
import { CreatePromptSheet } from "@/components/modals";
import { getPrompt, updatePrompt } from '@/services/prompts';

const PromptDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);

  // Main prompt query
  const { data: prompt, isLoading, error } = useQuery({
    queryKey: ['prompt', id],
    queryFn: async () => {
      try {
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError) throw new Error('Authentication error');
        if (!user) {
          navigate('/signin', { state: { from: `/app/prompts/${id}` } });
          throw new Error('Authentication required');
        }
        
        const data = await getPrompt(id);
        if (!data) throw new Error('Prompt not found');
        return data;
      } catch (error) {
        console.error('Error in prompt query:', error);
        throw error;
      }
    },
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 30,
    retry: false
  });

  const handleCopyPrompt = useCallback(() => {
    if (!prompt?.content) return;
    navigator.clipboard.writeText(prompt.content);
    toast.success("Prompt copied to clipboard!");
  }, [prompt?.content]);

  if (isLoading) {
    return <div className="p-8 max-w-4xl mx-auto">Loading prompt...</div>;
  }

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-center text-red-500">
            <p className="font-semibold">Error loading prompt</p>
            <p className="text-sm mt-2">{error.message}</p>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="mt-4"
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!prompt) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-center">
            <p className="font-semibold">Prompt not found</p>
            <p className="text-sm mt-2 text-muted-foreground">
              The prompt you're looking for might have been deleted or you may not have permission to view it.
            </p>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="mt-4"
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center md:ml-0 ml-16">
      <div className="p-8 max-w-4xl w-full">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold">{prompt.title}</h1>
              <p className="text-muted-foreground">
                Created {new Date(prompt.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <CardTitle>Prompt Content</CardTitle>
                    <CardDescription>{prompt.description}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsEditSheetOpen(true)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleCopyPrompt}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/30 p-4 rounded-md prose prose-sm max-w-none dark:prose-invert">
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
                    {prompt.content}
                  </ReactMarkdown>
                </div>
                <div className="flex flex-wrap gap-2">
                  {prompt.tags?.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
        </div>

        <CreatePromptSheet
          isOpen={isEditSheetOpen}
          onOpenChange={setIsEditSheetOpen}
          initialData={prompt}
          mode="edit"
        />
      </div>
    </div>
  );
};

export default PromptDetail;