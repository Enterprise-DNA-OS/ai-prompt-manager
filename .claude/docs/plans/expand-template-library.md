# Expand Template Library

> **Goal:** Build out a comprehensive library of 40-50 high-quality templates across all categories following the proven pattern.

## Context

We've successfully created 20 curated templates organized in 5 main categories (Business, Writing, Analysis, Productivity, Brainstorming). The templates are production-ready, well-tested, and immediately visible in the Community section.

**Current state:**
- 20 templates seeded in database
- 5 categories populated
- Community page displays templates with filtering and "Curated" badges
- Templates page shows only categories with actual templates

**Strategy for expansion:**
- Add 20-30 more templates across existing categories (deepen each category)
- Consider 1-2 new niche categories if high-value (e.g., "Sales & Customer Success", "Engineering & DevOps")
- Maintain same quality bar: detailed descriptions, placeholder-rich content, relevant tags
- Use SQL migration pattern for safe, repeatable deployments
- Keep templates modular and under 300 lines of content

## Tasks

### Task 1: Analyze existing templates and identify gaps
**Files:** (Analysis only)

- [ ] Review the 20 existing templates by category
- [ ] Identify which categories need deepening
- [ ] Determine if new categories make sense (Sales, Engineering, etc.)
- [ ] Plan ~5-6 templates per category target

### Task 2: Create Business category templates (4-5 new ones)
**Files:** `.claude/docs/plans/templates/business.md`

- [ ] Customer Segmentation Framework
- [ ] Sales Pitch Template
- [ ] Vendor Evaluation Matrix
- [ ] Marketing Campaign Brief
- [ ] Business Model Canvas

### Task 3: Create Writing category templates (4-5 new ones)
**Files:** `.claude/docs/plans/templates/writing.md`

- [ ] Press Release Template
- [ ] Case Study Outline
- [ ] Landing Page Copy Framework
- [ ] LinkedIn Post Generator
- [ ] Whitepaper Structure

### Task 4: Create Analysis category templates (3-4 new ones)
**Files:** `.claude/docs/plans/templates/analysis.md`

- [ ] Market Research Framework
- [ ] User Interview Guide
- [ ] Data Analysis Checklist
- [ ] Trend Analysis Template

### Task 5: Create Productivity category templates (3-4 new ones)
**Files:** `.claude/docs/plans/templates/productivity.md`

- [ ] Sprint Planning Template
- [ ] Performance Review Framework
- [ ] Goal Setting (OKR) Template
- [ ] Time Audit & Optimization

### Task 6: Create new "Sales & Customer Success" category (5 templates)
**Files:** `.claude/docs/plans/templates/sales-success.md`

- [ ] Sales Call Preparation
- [ ] Customer Feedback Template
- [ ] Objection Handling Framework
- [ ] Retention Strategy Plan
- [ ] Upsell Opportunity Tracker

### Task 7: Create SQL migration for new templates
**Files:** `supabase/migrations/expand_community_templates.sql`

- [ ] Generate IDs for 20-30 new templates
- [ ] Format all template data consistently
- [ ] Ensure proper categories, tags, timestamps
- [ ] Test syntax before deployment

### Task 8: Update templates page if needed
**Files:** `src/pages/templates/Templates.jsx` (if new categories added)

- [ ] Add config for new categories if needed
- [ ] Verify filtering works across all categories
- [ ] Test responsive layout with more categories

### Task 9: Verify deployment
**Files:** (Testing & verification)

- [ ] Run migration in Supabase
- [ ] Confirm all templates appear in Community section
- [ ] Check category filtering works
- [ ] Verify "Curated" badges display correctly
- [ ] Test forking templates from Community

## Verification

- [ ] Migration executes without errors
- [ ] All 40-50 templates visible in Community/Templates pages
- [ ] Category filtering shows correct counts
- [ ] Each template has proper description and tags
- [ ] Responsive design works across screen sizes
