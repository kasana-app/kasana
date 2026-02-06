# Integrating Kasana Design System with Storybook

**Version:** 1.0  
**Date:** February 6, 2026  
**Status:** Ready for Implementation

---

## Overview

This document outlines how to integrate the **Kasana Design System** (defined in `design-system.md`) with **Storybook** for visual documentation and component development.

### Current Situation

1. **Design system defined** (`specs/plans/design-system.md`)
    - Terracotta/Sage color palette
    - "Warm productivity" design philosophy
    - Dark-first approach
    - Gamification system
    - Complete component specifications

2. **Current implementation** uses:
    - Generic ShadCN UI components with default colors
    - Tailwind CSS v4 with basic design tokens
    - Neutral stone/gray color palette

3. **Goal:** Document current components in Storybook while preparing for migration to Kasana brand colors

---

## Two-Phase Approach

### Phase 1: Document Current State (Week 1-2)

**Goal:** Get Storybook running with existing components as-is

- Install Storybook
- Document all 25+ existing ShadCN components
- Create stories showing current neutral/gray theme
- Establish component documentation patterns

**Deliverable:** Working Storybook showing current components

### Phase 2: Apply Kasana Design System (Week 3+)

**Goal:** Gradually apply Kasana brand colors and style

- Update Tailwind config with Terracotta/Sage palette
- Customize design tokens in `app.css`
- Refine components one-by-one
- Document Kasana-specific patterns (gamification, celebrations, etc.)

**Deliverable:** Storybook reflecting Kasana design system

---

## Phase 1: Documenting Current Components

### Quick Start

Follow the complete installation guide in `storybook-implementation.md`:

1. Install Storybook dependencies
2. Create `.storybook/` configuration
3. Add scripts to `package.json`
4. Run `npm run storybook`

### Documentation Strategy

Document components **as they are now**:

```typescript
// Current approach - document what exists
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
    title: 'UI/Button',
    component: Button,
    tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Show current variants (default, destructive, outline, etc.)
export const Default: Story = {
    args: {
        children: 'Button',
    },
};
```

**Don't change components yet** - just document what exists.

---

## Phase 2: Kasana Design System Integration

### Step 1: Update Tailwind Configuration

**File: `tailwind.config.js`**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './resources/**/*.blade.php',
        './resources/**/*.js',
        './resources/**/*.tsx',
    ],
    theme: {
        extend: {
            colors: {
                // Kasana color palette
                terracotta: {
                    50: '#fdf6f3',
                    100: '#fbe8e1',
                    200: '#f8d5c7',
                    300: '#f2b8a2',
                    400: '#e8926f',
                    500: '#dc7046', // Primary
                    600: '#c9593a',
                    700: '#a84830',
                    800: '#8a3d2c',
                    900: '#723629',
                    950: '#3d1a12',
                },
                sage: {
                    50: '#f4f7f4',
                    100: '#e4ebe4',
                    200: '#c9d7ca',
                    300: '#a3baa5',
                    400: '#7a9a7d', // Primary
                    500: '#5a7d5d',
                    600: '#46634a',
                    700: '#3a503d',
                    800: '#314134',
                    900: '#29362c',
                    950: '#141d16',
                },
                stone: {
                    50: '#fafaf9',
                    100: '#f5f5f4',
                    200: '#e7e5e4',
                    300: '#d6d3d1',
                    400: '#a8a29e',
                    500: '#78716c',
                    600: '#57534e',
                    700: '#44403c',
                    800: '#292524',
                    900: '#1c1917',
                    950: '#0c0a09',
                },
            },
            fontFamily: {
                display: ['Outfit', 'system-ui', 'sans-serif'],
                body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'SF Mono', 'monospace'],
            },
            animation: {
                'check-bounce': 'check-bounce 0.4s ease-out',
                'fire-flicker': 'fire-flicker 1s ease-in-out infinite',
                'ring-fill': 'ring-fill 1s ease-out forwards',
                'confetti-fall': 'confetti-fall 0.6s ease-out forwards',
            },
            keyframes: {
                'check-bounce': {
                    '0%': { transform: 'scale(0)' },
                    '50%': { transform: 'scale(1.2)' },
                    '100%': { transform: 'scale(1)' },
                },
                'fire-flicker': {
                    '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
                    '25%': { transform: 'scale(1.05) rotate(-2deg)' },
                    '75%': { transform: 'scale(0.95) rotate(2deg)' },
                },
                'ring-fill': {
                    from: { strokeDashoffset: '100' },
                    to: { strokeDashoffset: 'var(--progress)' },
                },
                'confetti-fall': {
                    '0%': {
                        transform: 'translateY(-10px) rotate(0deg)',
                        opacity: '1',
                    },
                    '100%': {
                        transform: 'translateY(100px) rotate(720deg)',
                        opacity: '0',
                    },
                },
            },
        },
    },
    plugins: [],
};
```

### Step 2: Update Design Tokens in CSS

**File: `resources/css/app.css`**

Replace the current `:root` and `.dark` definitions with Kasana tokens:

```css
@import 'tailwindcss';

@plugin 'tailwindcss-animate';

@source '../views';
@source '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php';

@custom-variant dark (&:is(.dark *));

@theme {
    /* Kasana Design Tokens */
    --font-display: 'Outfit', system-ui, sans-serif;
    --font-body: 'Plus Jakarta Sans', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', 'SF Mono', monospace;

    --radius-lg: 0.75rem;
    --radius-md: 0.5rem;
    --radius-sm: 0.375rem;

    /* Semantic colors */
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-muted: var(--muted);
    --color-muted-foreground: var(--muted-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --color-destructive: var(--destructive);
    --color-destructive-foreground: var(--destructive-foreground);
    --color-border: var(--border);
    --color-ring: var(--ring);

    /* Gamification colors */
    --color-success: theme('colors.sage.400');
    --color-warning: #e9a23b;
    --color-error: #dc4a4a;
    --color-streak: #f59e0b;
    --color-xp: theme('colors.sage.400');
    --color-level-up: theme('colors.terracotta.400');
    --color-achievement: #a855f7;
}

/* Dark mode (default) */
:root {
    --background: theme('colors.stone.950');
    --foreground: theme('colors.stone.100');
    --primary: theme('colors.terracotta.500');
    --primary-foreground: theme('colors.stone.100');
    --secondary: theme('colors.sage.400');
    --secondary-foreground: theme('colors.stone.950');
    --muted: theme('colors.stone.900');
    --muted-foreground: theme('colors.stone.400');
    --accent: theme('colors.sage.400');
    --accent-foreground: theme('colors.stone.100');
    --destructive: #dc4a4a;
    --destructive-foreground: theme('colors.stone.100');
    --border: theme('colors.stone.700');
    --ring: theme('colors.terracotta.500');
}

/* Light mode */
.light {
    --background: theme('colors.stone.50');
    --foreground: theme('colors.stone.900');
    --primary: theme('colors.terracotta.600');
    --primary-foreground: theme('colors.stone.50');
    --secondary: theme('colors.sage.500');
    --secondary-foreground: theme('colors.stone.50');
    --muted: theme('colors.stone.100');
    --muted-foreground: theme('colors.stone.600');
    --accent: theme('colors.sage.500');
    --accent-foreground: theme('colors.stone.50');
    --destructive: #dc4a4a;
    --destructive-foreground: theme('colors.stone.50');
    --border: theme('colors.stone.200');
    --ring: theme('colors.terracotta.600');
}

@layer base {
    * {
        @apply border-border;
    }

    body {
        @apply bg-background text-foreground;
        font-family: var(--font-body);
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        font-family: var(--font-display);
    }
}
```

### Step 3: Load Kasana Fonts

**Add to `resources/views/app.blade.php` or create font loading:**

```html
<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
    href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
    rel="stylesheet"
/>
```

### Step 4: Update Storybook Documentation

**Create: `resources/js/stories/KasanaDesignTokens.mdx`**

```mdx
import { Meta, ColorPalette, ColorItem, Typeset } from '@storybook/blocks';

<Meta title="Kasana Design System/Design Tokens" />

# Kasana Design Tokens

The Kasana design system embodies **"Warm productivity"** — a balance between clean professionalism and warm, human-centered design.

## Design Philosophy

- **Dark-first, light-ready** - Dark mode is designed first, light mode is a thoughtful adaptation
- **Calm confidence** - Reassuring UI that guides without panic
- **Earned delight** - Gamification rewards consistency through habit
- **Speed over spectacle** - Mobile-first, one-handed operation

## Color Palette

### Terracotta (Primary)

Warmth, completion, primary actions

<ColorPalette>
    <ColorItem
        title="Terracotta"
        subtitle="Primary brand color"
        colors={{
            50: '#fdf6f3',
            100: '#fbe8e1',
            200: '#f8d5c7',
            300: '#f2b8a2',
            400: '#e8926f',
            500: '#dc7046',
            600: '#c9593a',
            700: '#a84830',
            800: '#8a3d2c',
            900: '#723629',
        }}
    />
</ColorPalette>

### Sage (Secondary)

Balance, nature, calm, completed tasks

<ColorPalette>
    <ColorItem
        title="Sage"
        subtitle="Secondary brand color"
        colors={{
            50: '#f4f7f4',
            100: '#e4ebe4',
            200: '#c9d7ca',
            300: '#a3baa5',
            400: '#7a9a7d',
            500: '#5a7d5d',
            600: '#46634a',
            700: '#3a503d',
            800: '#314134',
            900: '#29362c',
        }}
    />
</ColorPalette>

### Stone (Neutral)

Warm grays for backgrounds and text

<ColorPalette>
    <ColorItem
        title="Stone"
        subtitle="Neutral colors"
        colors={{
            50: '#fafaf9',
            100: '#f5f5f4',
            200: '#e7e5e4',
            300: '#d6d3d1',
            400: '#a8a29e',
            500: '#78716c',
            600: '#57534e',
            700: '#44403c',
            800: '#292524',
            900: '#1c1917',
            950: '#0c0a09',
        }}
    />
</ColorPalette>

## Typography

### Font Families

<div className="my-8 space-y-4">
    <div>
        <h3 className="font-display text-2xl font-semibold">
            Outfit (Display)
        </h3>
        <p className="text-muted-foreground">
            For headings, celebrations, big moments. Geometric, friendly,
            modern.
        </p>
    </div>

    <div>
        <h3 className="font-body text-2xl font-semibold">
            Plus Jakarta Sans (Body)
        </h3>
        <p className="text-muted-foreground">
            For everything else. Warm, readable, professional.
        </p>
    </div>

    <div>
        <h3 className="font-mono text-2xl font-semibold">
            JetBrains Mono (Monospace)
        </h3>
        <p className="text-muted-foreground">
            For stats, numbers, streaks. Clean and technical.
        </p>
    </div>
</div>

## Usage Guidelines

### When to Use Terracotta

- Primary action buttons
- Overdue task indicators
- Completion celebrations
- CTAs and important actions

### When to Use Sage

- Completed tasks
- Success states
- Secondary actions
- Calm, positive feedback

### When to Use Stone

- Backgrounds (dark: 950, light: 50)
- Text (dark: 100-400, light: 600-900)
- Borders and dividers
- Subtle UI elements
```

### Step 5: Create Kasana-Specific Component Stories

**Example: Task Card Component**

```typescript
// resources/js/stories/TaskCard.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Kasana/Task Card',
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const DueToday: Story = {
  render: () => (
    <div className="max-w-md p-4 bg-card border-l-4 border-terracotta-500 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="size-6 rounded-full border-2 border-stone-400" />
          <h3 className="font-semibold">Clean kitchen counters</h3>
        </div>
        <span className="text-sm text-terracotta-500 font-medium">Today</span>
      </div>
      <div className="flex items-center gap-2 ml-9 text-sm text-muted-foreground">
        <span>🍳 Kitchen</span>
        <span>·</span>
        <span>10 min</span>
      </div>
    </div>
  ),
};

export const Completed: Story = {
  render: () => (
    <div className="max-w-md p-4 bg-card rounded-lg opacity-60">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="size-6 rounded-full bg-sage-400 flex items-center justify-center">
            <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-semibold line-through">Clean kitchen counters</h3>
        </div>
      </div>
      <div className="flex items-center gap-2 ml-9 text-sm text-muted-foreground">
        <span>🍳 Kitchen</span>
        <span>·</span>
        <span>Completed 2h ago</span>
      </div>
    </div>
  ),
};

export const Overdue: Story = {
  render: () => (
    <div className="max-w-md p-4 bg-terracotta-950 border-l-4 border-terracotta-500 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="size-2 rounded-full bg-terracotta-500 animate-pulse" />
          <h3 className="font-semibold">Clean kitchen counters</h3>
        </div>
        <span className="text-sm text-terracotta-400 font-medium">2 days overdue</span>
      </div>
      <div className="flex items-center gap-2 ml-5 text-sm text-muted-foreground">
        <span>🍳 Kitchen</span>
        <span>·</span>
        <span>10 min</span>
      </div>
    </div>
  ),
};
```

---

## Migration Checklist

### Before Migration

- [ ] Storybook is installed and running
- [ ] All existing components are documented
- [ ] Design system spec is reviewed (`design-system.md`)

### During Migration

- [ ] Update Tailwind config with Kasana colors
- [ ] Update `app.css` with design tokens
- [ ] Load Kasana fonts (Outfit, Plus Jakarta Sans, JetBrains Mono)
- [ ] Update Button component with Terracotta/Sage colors
- [ ] Test dark/light mode switching
- [ ] Document each updated component in Storybook

### After Migration

- [ ] All components use Kasana color palette
- [ ] Storybook reflects complete design system
- [ ] Patterns documented (task cards, celebrations, etc.)
- [ ] Gamification components added (streak counter, progress rings, etc.)

---

## Next Steps

1. ✅ Complete Phase 1: Document current components (follow `storybook-implementation.md`)
2. ⏳ Review Kasana design system spec (`design-system.md`)
3. ⏳ Update Tailwind config with Kasana colors
4. ⏳ Update CSS design tokens
5. ⏳ Load Kasana fonts
6. ⏳ Refactor components one-by-one
7. ⏳ Document Kasana-specific patterns

---

For detailed Storybook setup instructions, see:

- `specs/plans/storybook-implementation.md` - Complete implementation plan
- `STORYBOOK.md` - Quick start guide
- `specs/plans/design-system.md` - Kasana design system specification
