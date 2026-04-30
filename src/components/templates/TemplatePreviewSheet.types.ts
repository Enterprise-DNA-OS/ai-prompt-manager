import { Prompt } from '@/services/prompts';

/**
 * Props for the TemplatePreviewSheet component
 */
export interface TemplatePreviewSheetProps {
  /** The template to preview */
  template: Prompt | null;
  /** Controls sheet open/close state */
  isOpen: boolean;
  /** Callback when sheet open state changes */
  onOpenChange: (open: boolean) => void;
  /** Callback when user clicks "Use Template" button */
  onUseTemplate: (template: Prompt) => void;
}

/**
 * Props for individual tab components
 */
export interface PreviewTabProps {
  /** Template content to display */
  content: string;
  /** Whether content has been copied */
  copiedContent: boolean;
  /** Callback to copy content to clipboard */
  onCopy: () => void;
}

export interface VariablesTabProps {
  /** List of extracted variables from template content */
  variables: string[];
}

export interface DetailsTabProps {
  /** Template object containing metadata */
  template: Prompt;
}

/**
 * Difficulty level for templates
 */
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

/**
 * Extended Prompt type with template-specific fields
 */
export interface TemplatePrompt extends Prompt {
  difficulty_level?: DifficultyLevel;
  use_count?: number;
  favorites_count?: number;
}
