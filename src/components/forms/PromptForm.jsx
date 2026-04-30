import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PromptTeamAndGroupFields } from './PromptTeamAndGroupFields';
import { PromptTagsField } from './PromptTagsField';
import { toast } from "sonner";
import { Copy } from 'lucide-react';

export const PromptForm = ({ newPrompt, setNewPrompt, onSubmit, initialData, isEditing, mode }) => {
  const isValid = newPrompt.title?.trim() && newPrompt.content?.trim();

  const emojiOptions = ['📝', '💡', '🎯', '🚀', '🔧', '📊', '🎨', '✨'];
  const selectedIcon = newPrompt.icon || '📝';

  const characterCount = newPrompt.content?.length || 0;
  const wordCount = newPrompt.content?.trim()
    ? newPrompt.content.trim().split(/\s+/).length
    : 0;

  const handleCopyContent = async () => {
    if (!newPrompt.content) {
      toast.error("No content to copy");
      return;
    }

    try {
      await navigator.clipboard.writeText(newPrompt.content);
      toast.success("Copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy to clipboard");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6 mt-4">
      {/* Core Details Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Core Details
        </h3>

        <div className="p-4 rounded-lg bg-muted/30 border border-border/50 space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium flex items-center gap-1">
              Title <span className="text-destructive">*</span>
            </label>
            <Input
              id="title"
              value={newPrompt.title}
              onChange={(e) => setNewPrompt(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter prompt title"
              className="bg-background"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Icon
            </label>
            <div className="flex gap-2 flex-wrap">
              {emojiOptions.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setNewPrompt(prev => ({ ...prev, icon: emoji }))}
                  className={`
                    w-10 h-10 text-xl rounded-md border-2 transition-all
                    hover:scale-110 hover:shadow-md
                    ${selectedIcon === emoji
                      ? 'border-primary bg-primary/10 shadow-sm'
                      : 'border-border bg-background hover:border-primary/50'
                    }
                  `}
                  aria-label={`Select ${emoji} icon`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Selected: <span className="text-base">{selectedIcon}</span>
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Description
            </label>
            <Input
              id="description"
              value={newPrompt.description}
              onChange={(e) => setNewPrompt(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter prompt description"
              className="bg-background"
            />
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="content" className="text-sm font-medium flex items-center gap-1">
            Prompt Content <span className="text-destructive">*</span>
            <span className="text-xs text-muted-foreground font-normal ml-1">(Main Input)</span>
          </label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleCopyContent}
            className="h-7 px-2 text-muted-foreground hover:text-foreground"
            disabled={!newPrompt.content}
          >
            <Copy className="h-3.5 w-3.5" />
          </Button>
        </div>
        <Textarea
          id="content"
          value={newPrompt.content}
          onChange={(e) => setNewPrompt(prev => ({ ...prev, content: e.target.value }))}
          placeholder="Enter your prompt content"
          className="min-h-[200px] border-2 border-primary/20 focus:border-primary/40 transition-colors"
          required
        />
        <div className="text-xs text-muted-foreground">
          {characterCount} characters, {wordCount} words
        </div>
      </div>

      {isEditing && (
        <div className="space-y-2">
          <label htmlFor="changeDescription" className="text-sm font-medium">
            Change Description
          </label>
          <Input
            id="changeDescription"
            value={newPrompt.changeDescription}
            onChange={(e) => setNewPrompt(prev => ({ ...prev, changeDescription: e.target.value }))}
            placeholder="Describe what changed in this version"
          />
        </div>
      )}

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
      </div>

      {/* Organization & Tags Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Organization & Tags
        </h3>

        <div className="space-y-4">
          <PromptTeamAndGroupFields newPrompt={newPrompt} setNewPrompt={setNewPrompt} />
          <PromptTagsField newPrompt={newPrompt} setNewPrompt={setNewPrompt} />
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={!isValid}>
        {mode === 'edit' ? 'Update Prompt' : (mode === 'fork' ? 'Fork Prompt' : 'Create Prompt')}
      </Button>
    </form>
  );
};