import { useState, useEffect, useCallback } from 'react';

export interface RecentTemplateEntry {
  templateId: string;
  timestamp: number;
}

const STORAGE_KEY = 'recentTemplates';
const MAX_RECENT_ITEMS = 10;

/**
 * Custom hook for managing recent templates in localStorage
 *
 * @returns Object containing recent template state and management functions
 *
 * @example
 * ```tsx
 * const { recentTemplates, addTemplate, clearTemplates } = useRecentTemplates();
 *
 * // Add a template when used
 * const handleUseTemplate = (templateId: string) => {
 *   addTemplate(templateId);
 *   // ... other logic
 * };
 * ```
 */
export const useRecentTemplates = () => {
  const [recentTemplates, setRecentTemplates] = useState<RecentTemplateEntry[]>(() => {
    return getRecentTemplates();
  });

  /**
   * Listen for storage updates (from other tabs/components)
   */
  useEffect(() => {
    const handleStorageUpdate = () => {
      setRecentTemplates(getRecentTemplates());
    };

    // Custom event from recentTemplatesStorage
    window.addEventListener('recentTemplatesUpdated', handleStorageUpdate);

    // Native storage event (cross-tab updates)
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) {
        handleStorageUpdate();
      }
    });

    return () => {
      window.removeEventListener('recentTemplatesUpdated', handleStorageUpdate);
      window.removeEventListener('storage', handleStorageUpdate);
    };
  }, []);

  /**
   * Add a template to recent history
   */
  const addTemplate = useCallback((templateId: string) => {
    if (!templateId) return;

    try {
      const current = getRecentTemplates();
      const timestamp = Date.now();

      // Remove existing entry if present
      const filtered = current.filter(entry => entry.templateId !== templateId);

      // Add new entry at the beginning
      const updated = [
        { templateId, timestamp },
        ...filtered
      ].slice(0, MAX_RECENT_ITEMS);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setRecentTemplates(updated);

      // Dispatch event for other components
      window.dispatchEvent(new CustomEvent('recentTemplatesUpdated', {
        detail: { templateId, timestamp }
      }));
    } catch (error) {
      console.error('Error adding recent template:', error);
    }
  }, []);

  /**
   * Clear all recent templates
   */
  const clearTemplates = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setRecentTemplates([]);

      window.dispatchEvent(new CustomEvent('recentTemplatesUpdated', {
        detail: null
      }));
    } catch (error) {
      console.error('Error clearing recent templates:', error);
    }
  }, []);

  /**
   * Check if a template is in recent history
   */
  const hasTemplate = useCallback((templateId: string): boolean => {
    return recentTemplates.some(entry => entry.templateId === templateId);
  }, [recentTemplates]);

  /**
   * Get template IDs in order of most recent
   */
  const getTemplateIds = useCallback((): string[] => {
    return recentTemplates.map(entry => entry.templateId);
  }, [recentTemplates]);

  return {
    recentTemplates,
    addTemplate,
    clearTemplates,
    hasTemplate,
    getTemplateIds,
    isEmpty: recentTemplates.length === 0,
    count: recentTemplates.length
  };
};

/**
 * Get recent templates from localStorage
 * @internal
 */
function getRecentTemplates(): RecentTemplateEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    // Validate structure and filter invalid entries
    return parsed
      .filter(entry =>
        entry &&
        typeof entry.templateId === 'string' &&
        typeof entry.timestamp === 'number'
      )
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, MAX_RECENT_ITEMS);
  } catch (error) {
    console.error('Error reading recent templates from localStorage:', error);
    return [];
  }
}
