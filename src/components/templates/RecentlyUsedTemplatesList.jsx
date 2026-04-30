import React from 'react';
import { RecentlyUsedTemplateItem } from './RecentlyUsedTemplateItem';

/**
 * @typedef {Object} RecentlyUsedTemplatesListProps
 * @property {Array<import('@/services/prompts').Prompt & { lastUsed: number }>} templates - Recent templates with lastUsed timestamp
 * @property {(template: import('@/services/prompts').Prompt) => void} onTemplateClick - Callback when template is clicked
 */

/**
 * RecentlyUsedTemplatesList Component
 *
 * Renders a horizontal scrollable list of recently used template items.
 * Handles the layout and scrolling behavior for the template cards.
 *
 * @param {RecentlyUsedTemplatesListProps} props
 */
export const RecentlyUsedTemplatesList = ({ templates, onTemplateClick }) => {
  return (
    <div className="relative -mx-2 px-2">
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
        {templates.map((template) => (
          <RecentlyUsedTemplateItem
            key={template.id}
            template={template}
            onClick={onTemplateClick}
          />
        ))}
      </div>
    </div>
  );
};
