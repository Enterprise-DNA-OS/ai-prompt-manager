/**
 * @typedef {Object} RecentTemplateEntry
 * @property {string} templateId - UUID of the template
 * @property {number} timestamp - Unix timestamp in milliseconds
 */

const STORAGE_KEY = 'recentTemplates';
const MAX_RECENT_ITEMS = 10;

/**
 * LocalStorage utility functions for managing recent templates
 */
export const recentTemplatesStorage = {
  /**
   * Get recent templates from localStorage
   * @returns {RecentTemplateEntry[]}
   */
  get: () => {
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
  },

  /**
   * Add or update a template in recent history
   * @param {string} templateId
   */
  add: (templateId) => {
    try {
      const current = recentTemplatesStorage.get();
      const timestamp = Date.now();

      // Remove existing entry if present
      const filtered = current.filter(entry => entry.templateId !== templateId);

      // Add new entry at the beginning
      const updated = [
        { templateId, timestamp },
        ...filtered
      ].slice(0, MAX_RECENT_ITEMS);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

      // Dispatch custom event for other components to listen
      window.dispatchEvent(new CustomEvent('recentTemplatesUpdated', {
        detail: { templateId, timestamp }
      }));
    } catch (error) {
      console.error('Error saving recent template to localStorage:', error);
    }
  },

  /**
   * Clear all recent templates
   */
  clear: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new CustomEvent('recentTemplatesUpdated', {
        detail: null
      }));
    } catch (error) {
      console.error('Error clearing recent templates:', error);
    }
  }
};
