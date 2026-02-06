# Kasana Design System + Storybook

## Overview

This project implements a **component-by-component approach** to building and documenting the Kasana design system using Storybook.

---

## Documentation Files

### 1. Design System Specification

**File:** `specs/plans/design-system.md`

The complete Kasana brand design system including:

- "Warm productivity" philosophy
- Terracotta/Sage color palette
- Outfit + Plus Jakarta Sans typography
- Gamification system (streaks, XP, achievements)
- Component specifications (task cards, celebrations, etc.)
- Dark-first design approach

### 2. Storybook Implementation Plan

**File:** `specs/plans/storybook-implementation.md`

Complete technical implementation guide:

- Installation steps
- Configuration files
- Component templates
- Story examples
- MDX documentation structure
- Workflow guidelines
- Troubleshooting

### 3. Design System Integration

**File:** `specs/plans/design-system-storybook-integration.md`

How to migrate from generic ShadCN to Kasana brand:

- Phase 1: Document current state
- Phase 2: Apply Kasana colors & fonts
- Tailwind config updates
- CSS design token migration
- Component refactoring strategy

### 4. Quick Start Guide

**File:** `STORYBOOK.md`

TL;DR version for getting started quickly:

- Installation commands
- Basic configuration
- Running Storybook
- Creating stories
- Common troubleshooting

---

## Quick Start

### Install Storybook

```bash
npm install -D @storybook/react-vite@^8.5 \
  @storybook/react@^8.5 \
  @storybook/addon-essentials@^8.5 \
  @storybook/addon-links@^8.5 \
  @storybook/addon-themes@^8.5 \
  @storybook/addon-measure@^8.5 \
  @storybook/addon-outline@^8.5 \
  storybook@^8.5
```

### Create Configuration

See `STORYBOOK.md` for complete configuration files:

- `.storybook/main.ts`
- `.storybook/preview.tsx`
- `.storybook/tsconfig.json`

### Run Storybook

```bash
npm run storybook
```

Visit http://localhost:6006

---

## Two-Phase Implementation

### Phase 1: Document Current Components (Weeks 1-2)

**Goal:** Get Storybook running with existing components

1. Install Storybook dependencies
2. Create configuration files
3. Document existing 25+ ShadCN components
4. Create stories showing current neutral theme

**Result:** Working Storybook with all components documented

### Phase 2: Apply Kasana Brand (Week 3+)

**Goal:** Migrate to Kasana design system

1. Update Tailwind config with Terracotta/Sage palette
2. Update CSS design tokens
3. Load Kasana fonts (Outfit, Plus Jakarta Sans, JetBrains Mono)
4. Refactor components one-by-one
5. Add Kasana-specific patterns (task cards, celebrations, etc.)

**Result:** Branded Storybook reflecting complete Kasana design

---

## Component Strategy

### Component-by-Component Workflow

1. **Select component** from `resources/js/Components/ui/`
2. **Create story file** (use `npm run new:component ComponentName`)
3. **Run Storybook** and view component
4. **Document all variants** with examples
5. **Test light/dark mode**
6. **Refine if needed**
7. **Move to next component**

### Priority Order

**Foundation (Week 1)**

- Button ✓ (Example provided)
- Input
- Label
- Checkbox

**Forms (Week 2)**

- Select
- Card
- Badge
- Alert

**Continue with remaining 25+ components...**

---

## Files Created

### Documentation

- ✅ `specs/plans/storybook-implementation.md` - Complete implementation plan
- ✅ `specs/plans/design-system-storybook-integration.md` - Migration strategy
- ✅ `STORYBOOK.md` - Quick start guide
- ✅ `DESIGN_SYSTEM_README.md` - This file

### MDX Documentation

- ✅ `resources/js/stories/Introduction.mdx` - Welcome & overview
- ✅ `resources/js/stories/DesignTokens.mdx` - Design tokens (current)
- ✅ `resources/js/stories/Patterns.mdx` - Common patterns
- ✅ `resources/js/stories/Accessibility.mdx` - A11y guidelines

### Example Stories

- ✅ `resources/js/Components/ui/button.stories.tsx` - Button examples
- ✅ `resources/js/stories/Colors.stories.tsx` - Color showcase

### Scripts

- ✅ `scripts/new-component.js` - Component generator

---

## What's Next

### Immediate Next Steps

1. **Install Storybook** (follow `STORYBOOK.md`)
2. **Run Storybook** to verify setup
3. **Review Button story** as example
4. **Start documenting components** one-by-one

### Future Steps

1. Complete Phase 1 (document all existing components)
2. Review Kasana design system spec
3. Begin Phase 2 (apply Kasana brand)
4. Add Kasana-specific components (task cards, celebrations, etc.)
5. Deploy Storybook to production

---

## Approach Benefits

✅ **Gradual implementation** - No "big bang" rewrite  
✅ **Document while you build** - Living style guide  
✅ **Visual testing** - Catch UI regressions immediately  
✅ **Component isolation** - Build without Laravel overhead  
✅ **Dark mode testing** - Built-in theme switcher  
✅ **Type safety** - Full TypeScript support  
✅ **Fast iteration** - Vite HMR in Storybook

---

## Support

**Questions or issues?**

- See detailed plan: `specs/plans/storybook-implementation.md`
- Check quick start: `STORYBOOK.md`
- Review Kasana design: `specs/plans/design-system.md`
- Troubleshooting: `STORYBOOK.md` (bottom section)

**Ready to start!**

Follow `STORYBOOK.md` for installation, then begin documenting components one-by-one.
