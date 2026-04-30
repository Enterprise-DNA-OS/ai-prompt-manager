# Code Architecture Refactoring Plan

> **Goal:** Refactor pages, components, and hooks to maintain modularity with files under 250-300 lines while improving code organization and best practices.

## Context

The codebase has several files exceeding the 250-300 line target, primarily in:
- Template components (5 files over/near limit)
- Account page (329 lines)
- FAQ and other home sections (237 lines)

The goal is to break these into smaller, focused modules while maintaining clean separation of concerns and improving code reusability.

## Tasks

### Task 1: Refactor Account Page
**Files:** `src/pages/account/Account.jsx` (329 lines → split into 5 files)

- [ ] Extract ProfileSettingsSection component
- [ ] Extract NotificationPreferencesSection component
- [ ] Extract PasswordSection component
- [ ] Extract EdnaEcosystemSection component
- [ ] Extract DangerZoneSection component
- [ ] Update Account.jsx to compose sections
- [ ] Verify all sections work correctly
- [ ] Test form submission for each section

### Task 2: Refactor RecentlyUsedTemplates Component
**Files:** `src/components/templates/RecentlyUsedTemplates.jsx` (262 lines)

- [ ] Extract localStorage utility functions to `utils/recentTemplatesStorage.ts`
- [ ] Create RecentlyUsedTemplatesList sub-component for list rendering
- [ ] Create RecentlyUsedTemplateItem sub-component for individual items
- [ ] Update RecentlyUsedTemplates to orchestrate logic
- [ ] Test localStorage persistence
- [ ] Test list rendering and item interactions

### Task 3: Refactor TemplatePreviewSheet Component
**Files:** `src/components/templates/TemplatePreviewSheet.jsx` (235 lines)

- [ ] Extract tab content into separate sub-components
- [ ] Separate sheet layout logic from content logic
- [ ] Create TemplatePreviewContent component
- [ ] Update mutations to be in custom hook if complex
- [ ] Verify preview functionality
- [ ] Test sheet open/close behavior

### Task 4: Refactor TemplatePreviewTabs Component
**Files:** `src/components/templates/TemplatePreviewTabs.jsx` (233 lines)

- [ ] Extract each tab content into separate files
- [ ] Create TabContent sub-components for each tab type
- [ ] Keep TemplatePreviewTabs as tab orchestrator only
- [ ] Test each tab renders correctly
- [ ] Test tab switching functionality

### Task 5: Refactor FeaturedTemplates Component
**Files:** `src/components/templates/FeaturedTemplates.jsx` (223 lines)

- [ ] Extract FeaturedTemplateItem sub-component
- [ ] Separate filtering/sorting logic into custom hook if needed
- [ ] Keep FeaturedTemplates focused on rendering
- [ ] Test filtering and display
- [ ] Verify template selection works

### Task 6: Refactor FAQSection Component
**Files:** `src/components/home/FAQSection.jsx` (237 lines)

- [ ] Extract FAQItem sub-component
- [ ] Extract FAQ data to separate constant file if not already
- [ ] Keep FAQSection focused on rendering list
- [ ] Test accordion behavior
- [ ] Verify all FAQs display correctly

### Task 7: Review and Monitor Medium-Priority Files
**Files:** Templates.jsx, ChainDetail.jsx, PromptsList.jsx (all 200-273 lines)

- [ ] Review Templates.jsx code organization
- [ ] Identify extractable sub-components
- [ ] Plan refactoring if exceeding 300 lines
- [ ] Review ChainDetail.jsx for composition opportunities
- [ ] Review PromptsList.jsx for PromptItem extraction
- [ ] Document any refactoring needs

### Task 8: Verify Hook Organization
**Files:** `src/hooks/`

- [ ] Review usePromptForm.ts (183 lines)
- [ ] Check if state management and mutation logic should be separated
- [ ] Verify useRecentTemplates.ts organization
- [ ] Confirm hook separation of concerns is optimal
- [ ] Document any improvements made

## Refactoring Principles

1. **Separation of Concerns**: Each component/file has a single responsibility
2. **Reusability**: Extract common patterns into sub-components or utilities
3. **Size Limit**: Keep files under 250-300 lines
4. **Type Safety**: Maintain TypeScript where applicable
5. **Testing**: Verify functionality after each refactoring
6. **Documentation**: Update imports in parent components

## Verification

- [ ] All refactored components render correctly
- [ ] No console errors or warnings introduced
- [ ] Files are organized logically by feature
- [ ] No duplicate code between components
- [ ] Parent components properly compose sub-components
- [ ] All interactive features work as expected
- [ ] Code follows existing project patterns
- [ ] File sizes are within guidelines
