/**
 * Shared utilities and constants for template preview tabs
 */

export const DIFFICULTY_COLORS = {
  beginner: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
  intermediate: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20',
  advanced: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
};

export const DIFFICULTY_LEVELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

/**
 * Highlights template variables in content by wrapping them in styled spans
 * @param {string} content - The template content
 * @returns {string} HTML string with highlighted variables
 */
export const highlightVariables = (content) => {
  if (!content) return '';
  return content.replace(
    /\{([^}]+)\}/g,
    '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary/20 text-primary border border-primary/30">{$1}</span>'
  );
};
