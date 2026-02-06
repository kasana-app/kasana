# Storybook Implementation Plan for Kasana Design System

**Version:** 1.0  
**Date:** February 6, 2026  
**Status:** Ready for Implementation

---

## Overview

This document outlines the complete implementation plan for integrating Storybook into the Kasana application as a visual design system documentation and component development tool.

### Goals

- ✅ Document all UI components with interactive examples
- ✅ Create living design system documentation
- ✅ Enable isolated component development
- ✅ Support light/dark mode testing
- ✅ Maintain component-by-component workflow

### Scope

**Full System Documentation** including:

- All 25+ existing UI components
- Application-specific components
- Design tokens (colors, typography, spacing)
- Common patterns and guidelines
- Accessibility documentation

---

## Current Setup Analysis

### Existing Infrastructure

| Component       | Status        | Notes                                |
| --------------- | ------------- | ------------------------------------ |
| React 19        | ✅ Installed  | Using automatic JSX transform        |
| TypeScript      | ✅ Configured | Strict mode, path aliases (`@/*`)    |
| Tailwind CSS v4 | ✅ Installed  | Design tokens in `app.css`           |
| ShadCN UI       | ✅ Installed  | 25+ components using CVA + Radix     |
| Theme System    | ✅ Working    | `use-appearance` hook for light/dark |
| Vite            | ✅ Configured | Laravel Vite plugin + React          |

### Component Structure

Components follow ShadCN conventions:

- Class Variance Authority (CVA) for variants
- Radix UI primitives for accessibility
- `cn()` utility for class merging
- TypeScript with proper typing
- `data-slot` attributes for styling hooks

**Example component pattern:**

```typescript
// resources/js/Components/ui/button.tsx
const buttonVariants = cva(/* base styles */, {
  variants: { variant, size },
  defaultVariants: { variant: "default", size: "default" }
})

function Button({ variant, size, asChild, ...props }) {
  const Comp = asChild ? Slot : "button"
  return <Comp className={cn(buttonVariants({ variant, size }))} {...props} />
}
```

---

## Phase 1: Storybook Installation & Configuration

### 1.1 Install Dependencies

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

**Why these packages:**

- `@storybook/react-vite` - Storybook with Vite builder (fast HMR)
- `@storybook/addon-essentials` - Controls, actions, viewport, backgrounds, docs
- `@storybook/addon-themes` - Dark mode toggle integration
- `@storybook/addon-measure` - Measure spacing/dimensions in UI
- `@storybook/addon-outline` - Debug layout with element outlines

### 1.2 Create Storybook Configuration

**File: `.storybook/main.ts`**

```typescript
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
    stories: [
        '../resources/js/**/*.mdx',
        '../resources/js/**/*.stories.@(js|jsx|ts|tsx)',
    ],
    addons: [
        '@storybook/addon-links',
        '@storybook/addon-essentials',
        '@storybook/addon-themes',
        '@storybook/addon-measure',
        '@storybook/addon-outline',
    ],
    framework: {
        name: '@storybook/react-vite',
        options: {},
    },
    docs: {
        autodocs: 'tag',
    },
    viteFinal: async (config) => {
        return mergeConfig(config, {
            resolve: {
                alias: {
                    '@': '/resources/js',
                },
            },
        });
    },
};

export default config;
```

**File: `.storybook/preview.tsx`**

```typescript
import type { Preview } from '@storybook/react';
import { withThemeByClassName } from '@storybook/addon-themes';
import '../resources/css/app.css';

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        backgrounds: {
            default: 'light',
            values: [
                { name: 'light', value: '#ffffff' },
                { name: 'dark', value: '#0a0a0a' },
            ],
        },
        layout: 'centered',
    },
    decorators: [
        withThemeByClassName({
            themes: {
                light: '',
                dark: 'dark',
            },
            defaultTheme: 'light',
        }),
    ],
};

export default preview;
```

**File: `.storybook/tsconfig.json`**

```json
{
    "extends": "../tsconfig.json",
    "compilerOptions": {
        "jsx": "react-jsx",
        "moduleResolution": "bundler",
        "esModuleInterop": true
    },
    "include": ["../resources/js/**/*", "./**/*"],
    "exclude": ["../node_modules", "../vendor", "../storage", "../public"]
}
```

### 1.3 Update package.json Scripts

```json
{
    "scripts": {
        "dev": "vite",
        "build": "vite build",
        "storybook": "storybook dev -p 6006",
        "build-storybook": "storybook build",
        "storybook:build": "storybook build -o public/storybook"
    }
}
```

### 1.4 Update .gitignore

```
# Storybook
storybook-static/
.storybook/build-info.json
```

---

## Phase 2: Component Templates

### 2.1 Component Story Template

Create a reusable story template for all components:

**File: `resources/js/Components/ui/__template.stories.tsx`**

````typescript
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './component-name';

/**
 * Component description goes here.
 *
 * @example
 * ```tsx
 * <ComponentName variant="default">Content</ComponentName>
 * ```
 */
const meta = {
  title: 'UI/ComponentName',
  component: ComponentName,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary'],
      description: 'Visual variant of the component',
    },
  },
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default state of the component
 */
export const Default: Story = {
  args: {
    children: 'Example content',
  },
};

/**
 * Secondary variant
 */
export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Example content',
  },
};

/**
 * All variants displayed together for visual comparison
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <ComponentName variant="default">Default</ComponentName>
      <ComponentName variant="secondary">Secondary</ComponentName>
    </div>
  ),
};
````

### 2.2 Example: Button Component Story

**File: `resources/js/Components/ui/button.stories.tsx`**

````typescript
import type { Meta, StoryObj } from '@storybook/react';
import { Mail, Loader2 } from 'lucide-react';
import { Button } from './button';

/**
 * Primary button component for user actions.
 *
 * Supports multiple variants, sizes, and can render as a child component
 * using the `asChild` prop with Radix UI's Slot component.
 *
 * @example
 * ```tsx
 * <Button variant="default" size="default">
 *   Click me
 * </Button>
 * ```
 */
const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'Size of the button',
    },
    asChild: {
      control: 'boolean',
      description: 'Render as child component (Radix Slot)',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost',
  },
};

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
};

export const Icon: Story = {
  args: {
    size: 'icon',
    children: <Mail className="size-4" />,
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Mail className="size-4" />
        Login with Email
      </>
    ),
  },
};

export const Loading: Story = {
  args: {
    disabled: true,
    children: (
      <>
        <Loader2 className="size-4 animate-spin" />
        Please wait
      </>
    ),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled',
  },
};

/**
 * All button variants displayed together
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Button variant="default">Default</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
    </div>
  ),
};

/**
 * All button sizes displayed together
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">
        <Mail className="size-4" />
      </Button>
    </div>
  ),
};
````

### 2.3 Component Scaffolding Script

**File: `scripts/new-component.js`**

```javascript
#!/usr/bin/env node

/**
 * Scaffold a new UI component with story file
 *
 * Usage:
 *   node scripts/new-component.js ComponentName
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const componentName = process.argv[2];

if (!componentName) {
    console.error('❌ Please provide a component name');
    console.error('Usage: node scripts/new-component.js ComponentName');
    process.exit(1);
}

const kebabName = componentName
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase();

const componentPath = path.join(
    __dirname,
    '../resources/js/Components/ui',
    `${kebabName}.tsx`,
);

const storyPath = path.join(
    __dirname,
    '../resources/js/Components/ui',
    `${kebabName}.stories.tsx`,
);

// Component template
const componentTemplate = `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const ${componentName.toLowerCase()}Variants = cva(
  "base-styles-here",
  {
    variants: {
      variant: {
        default: "default-variant-styles",
        secondary: "secondary-variant-styles",
      },
      size: {
        default: "default-size-styles",
        sm: "small-size-styles",
        lg: "large-size-styles",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ${componentName}Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof ${componentName.toLowerCase()}Variants> {}

function ${componentName}({
  className,
  variant,
  size,
  ...props
}: ${componentName}Props) {
  return (
    <div
      data-slot="${kebabName}"
      className={cn(${componentName.toLowerCase()}Variants({ variant, size, className }))}
      {...props}
    />
  )
}

export { ${componentName}, ${componentName.toLowerCase()}Variants }
`;

// Story template
const storyTemplate = `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentName} } from './${kebabName}';

/**
 * ${componentName} component description.
 * 
 * @example
 * \`\`\`tsx
 * <${componentName} variant="default">Content</${componentName}>
 * \`\`\`
 */
const meta = {
  title: 'UI/${componentName}',
  component: ${componentName},
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary'],
      description: 'Visual variant of the component',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'Size variant',
    },
  },
} satisfies Meta<typeof ${componentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default content',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary content',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small size',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large size',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <${componentName} variant="default">Default</${componentName}>
      <${componentName} variant="secondary">Secondary</${componentName}>
    </div>
  ),
};
`;

// Write files
try {
    if (fs.existsSync(componentPath)) {
        console.error(`❌ Component already exists: ${componentPath}`);
        process.exit(1);
    }

    fs.writeFileSync(componentPath, componentTemplate);
    fs.writeFileSync(storyPath, storyTemplate);

    console.log('✅ Component created successfully!');
    console.log(`   Component: ${componentPath}`);
    console.log(`   Story: ${storyPath}`);
    console.log('');
    console.log('Next steps:');
    console.log('1. Edit the component with your styles and logic');
    console.log('2. Update the story with real examples');
    console.log('3. Run: npm run storybook');
} catch (error) {
    console.error('❌ Error creating component:', error.message);
    process.exit(1);
}
```

Make it executable:

```bash
chmod +x scripts/new-component.js
```

Add to package.json:

```json
{
    "scripts": {
        "new:component": "node scripts/new-component.js"
    }
}
```

Usage:

```bash
npm run new:component Alert
```

---

## Phase 3: Design System Documentation (MDX)

### 3.1 Introduction

**File: `resources/js/stories/Introduction.mdx`**

````mdx
import { Meta } from '@storybook/blocks';

<Meta title="Design System/Introduction" />

# Kasana Design System

Welcome to the Kasana design system documentation. This living style guide documents all UI components, patterns, and design tokens used throughout the application.

## What is Kasana?

Kasana is a household operations management app that helps individuals and families organize cleaning schedules and chores. It uses AI to generate personalized cleaning plans during onboarding, making setup fast and frictionless.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Components:** ShadCN UI (Radix UI primitives)
- **Backend:** Laravel 12 with Inertia.js

## Design Principles

1. **Accessibility First** - All components follow WCAG 2.1 AA standards
2. **Dark Mode Support** - Full light/dark theme system
3. **Composable** - Components built with Radix UI primitives
4. **Type-Safe** - Complete TypeScript coverage
5. **Responsive** - Mobile-first design approach

## Getting Started

### For Developers

1. **Browse Components** - Explore all UI components in the sidebar
2. **View Variants** - Each component shows all available variants and states
3. **Copy Code** - Use the "Show code" feature to copy examples
4. **Test Themes** - Toggle light/dark mode in the toolbar

### Component Structure

All components follow a consistent pattern:

```tsx
import { ComponentName } from '@/Components/ui/component-name';

<ComponentName variant="default" size="md">
    Content
</ComponentName>;
```
````

### Path Aliases

- `@/*` - Maps to `resources/js/*`
- `@/Components/ui/*` - UI components
- `@/lib/*` - Utilities and helpers

## Navigation

- **Design System** - Design tokens, colors, typography
- **UI** - All reusable UI components
- **Components** - Application-specific components
- **Patterns** - Common patterns and layouts

## Resources

- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [Radix UI Docs](https://www.radix-ui.com/primitives/docs/overview/introduction)
- [ShadCN UI](https://ui.shadcn.com/)

````

### 3.2 Design Tokens

**File: `resources/js/stories/DesignTokens.mdx`**

```mdx
import { Meta, ColorPalette, ColorItem, Typeset } from '@storybook/blocks';

<Meta title="Design System/Design Tokens" />

# Design Tokens

Kasana uses CSS custom properties for design tokens, providing a consistent design language across the application with automatic light/dark mode support.

## Color System

### Semantic Colors

Our color system uses semantic naming for better maintainability and theme switching.

<ColorPalette>
  <ColorItem
    title="Background"
    subtitle="Page background color"
    colors={{
      'Light': 'oklch(1 0 0)',
      'Dark': 'oklch(0.145 0 0)'
    }}
  />
  <ColorItem
    title="Foreground"
    subtitle="Main text color"
    colors={{
      'Light': 'oklch(0.145 0 0)',
      'Dark': 'oklch(0.985 0 0)'
    }}
  />
  <ColorItem
    title="Primary"
    subtitle="Primary brand color"
    colors={{
      'Primary': 'oklch(0.205 0 0)',
      'Foreground': 'oklch(0.985 0 0)'
    }}
  />
  <ColorItem
    title="Secondary"
    subtitle="Secondary actions"
    colors={{
      'Secondary': 'oklch(0.97 0 0)',
      'Foreground': 'oklch(0.205 0 0)'
    }}
  />
  <ColorItem
    title="Muted"
    subtitle="Subtle backgrounds"
    colors={{
      'Muted': 'oklch(0.97 0 0)',
      'Foreground': 'oklch(0.556 0 0)'
    }}
  />
  <ColorItem
    title="Accent"
    subtitle="Accented UI elements"
    colors={{
      'Accent': 'oklch(0.97 0 0)',
      'Foreground': 'oklch(0.205 0 0)'
    }}
  />
  <ColorItem
    title="Destructive"
    subtitle="Destructive actions"
    colors={{
      'Destructive': 'oklch(0.577 0.245 27.325)',
      'Foreground': 'oklch(0.577 0.245 27.325)'
    }}
  />
</ColorPalette>

### Usage in Components

```tsx
// Using Tailwind utility classes
<div className="bg-background text-foreground">
  <button className="bg-primary text-primary-foreground">
    Primary Button
  </button>
</div>

// Using CSS custom properties directly
<div style={{ backgroundColor: 'var(--color-background)' }}>
  Content
</div>
````

## Typography

### Font Family

**Primary Font:** Instrument Sans

<Typeset
fontSizes={[12, 14, 16, 20, 24, 32, 40, 48]}
fontWeight={400}
sampleText="The quick brown fox jumps over the lazy dog"
fontFamily="Instrument Sans"
/>

### Font Weights

- **Regular (400):** Body text, paragraphs
- **Medium (500):** Emphasized text
- **Semibold (600):** Headings, labels
- **Bold (700):** Strong emphasis

### Type Scale

| Class       | Size            | Line Height | Usage                      |
| ----------- | --------------- | ----------- | -------------------------- |
| `text-xs`   | 0.75rem (12px)  | 1rem        | Small labels, captions     |
| `text-sm`   | 0.875rem (14px) | 1.25rem     | Body text (mobile), labels |
| `text-base` | 1rem (16px)     | 1.5rem      | Body text (default)        |
| `text-lg`   | 1.125rem (18px) | 1.75rem     | Lead paragraphs            |
| `text-xl`   | 1.25rem (20px)  | 1.75rem     | Small headings             |
| `text-2xl`  | 1.5rem (24px)   | 2rem        | Section headings           |
| `text-3xl`  | 1.875rem (30px) | 2.25rem     | Page headings              |
| `text-4xl`  | 2.25rem (36px)  | 2.5rem      | Hero headings              |

## Spacing

Consistent spacing system based on `0.25rem` (4px) increments.

| Token        | Value          | Usage               |
| ------------ | -------------- | ------------------- |
| `spacing-1`  | 0.25rem (4px)  | Tight spacing       |
| `spacing-2`  | 0.5rem (8px)   | Small gaps          |
| `spacing-3`  | 0.75rem (12px) | Default gaps        |
| `spacing-4`  | 1rem (16px)    | Standard spacing    |
| `spacing-6`  | 1.5rem (24px)  | Section spacing     |
| `spacing-8`  | 2rem (32px)    | Large spacing       |
| `spacing-12` | 3rem (48px)    | Extra large spacing |

## Border Radius

Rounded corners using our radius system:

| Token         | Value                     | Usage           |
| ------------- | ------------------------- | --------------- |
| `--radius`    | 0.625rem (10px)           | Base radius     |
| `--radius-lg` | var(--radius)             | Large elements  |
| `--radius-md` | calc(var(--radius) - 2px) | Medium elements |
| `--radius-sm` | calc(var(--radius) - 4px) | Small elements  |

```tsx
// Using with Tailwind
<div className="rounded-lg">Large radius</div>
<div className="rounded-md">Medium radius</div>
<div className="rounded-sm">Small radius</div>
```

## Shadows

Shadow system for depth and elevation:

| Class       | Value            | Usage               |
| ----------- | ---------------- | ------------------- |
| `shadow-xs` | Custom shadow    | Buttons, cards      |
| `shadow-sm` | Tailwind default | Subtle elevation    |
| `shadow-md` | Tailwind default | Dropdowns, popovers |
| `shadow-lg` | Tailwind default | Modals, sheets      |

## Transitions

Standard transition timing:

```css
transition-[color,box-shadow]
```

- **Duration:** 150ms (Tailwind default)
- **Easing:** ease-in-out
- **Properties:** color, box-shadow, background-color

## Focus States

All interactive elements use consistent focus styles:

```css
focus-visible:border-ring
focus-visible:ring-ring/50
focus-visible:ring-[3px]
```

## Dark Mode

Dark mode is implemented using the `dark` class on a parent element:

```tsx
<html className="dark">
    {/* All child elements automatically use dark mode colors */}
</html>
```

Toggle dark mode using the theme hook:

```tsx
import { useAppearance } from '@/hooks/use-appearance';

function ThemeToggle() {
    const { theme, setTheme } = useAppearance();

    return (
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            Toggle theme
        </button>
    );
}
```

````

### 3.3 Color Showcase

**File: `resources/js/stories/Colors.stories.tsx`**

```typescript
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Design System/Colors',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllColors: Story = {
  render: () => {
    const colorTokens = [
      { name: 'Background', className: 'bg-background text-foreground', description: 'Page background' },
      { name: 'Foreground', className: 'bg-foreground text-background', description: 'Main text color' },
      { name: 'Primary', className: 'bg-primary text-primary-foreground', description: 'Primary actions' },
      { name: 'Secondary', className: 'bg-secondary text-secondary-foreground', description: 'Secondary actions' },
      { name: 'Muted', className: 'bg-muted text-muted-foreground', description: 'Subtle backgrounds' },
      { name: 'Accent', className: 'bg-accent text-accent-foreground', description: 'Accented elements' },
      { name: 'Destructive', className: 'bg-destructive text-white', description: 'Destructive actions' },
      { name: 'Card', className: 'bg-card text-card-foreground border border-border', description: 'Card backgrounds' },
      { name: 'Popover', className: 'bg-popover text-popover-foreground border border-border', description: 'Popover backgrounds' },
    ];

    return (
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Color System</h1>
          <p className="text-muted-foreground">
            Semantic color tokens with automatic light/dark mode support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {colorTokens.map(({ name, className, description }) => (
            <div key={name} className="space-y-2">
              <div className={`p-6 rounded-lg ${className} min-h-32 flex items-center justify-center`}>
                <div className="text-center">
                  <div className="font-semibold text-lg">{name}</div>
                  <div className="text-sm opacity-75 mt-1">{description}</div>
                </div>
              </div>
              <code className="text-xs block p-2 bg-muted rounded">
                className="{className.split(' ').slice(0, 2).join(' ')}"
              </code>
            </div>
          ))}
        </div>

        <div className="border-t pt-8 mt-8">
          <h2 className="text-2xl font-bold mb-4">Utility Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="bg-border h-20 rounded-lg flex items-center justify-center text-sm">
                Border
              </div>
              <code className="text-xs block p-2 bg-muted rounded">border-border</code>
            </div>
            <div className="space-y-2">
              <div className="bg-input h-20 rounded-lg flex items-center justify-center text-sm">
                Input
              </div>
              <code className="text-xs block p-2 bg-muted rounded">border-input</code>
            </div>
            <div className="space-y-2">
              <div className="bg-ring h-20 rounded-lg flex items-center justify-center text-sm">
                Ring
              </div>
              <code className="text-xs block p-2 bg-muted rounded">ring-ring</code>
            </div>
          </div>
        </div>
      </div>
    );
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">Light vs Dark Mode</h1>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Light Mode (Default)</h2>
          <div className="bg-background border border-border p-6 rounded-lg space-y-3">
            <div className="bg-primary text-primary-foreground px-4 py-2 rounded-md">
              Primary
            </div>
            <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md">
              Secondary
            </div>
            <div className="bg-muted text-muted-foreground px-4 py-2 rounded-md">
              Muted
            </div>
            <div className="bg-accent text-accent-foreground px-4 py-2 rounded-md">
              Accent
            </div>
          </div>
        </div>

        <div className="dark space-y-4">
          <h2 className="text-xl font-semibold">Dark Mode</h2>
          <div className="bg-background border border-border p-6 rounded-lg space-y-3">
            <div className="bg-primary text-primary-foreground px-4 py-2 rounded-md">
              Primary
            </div>
            <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md">
              Secondary
            </div>
            <div className="bg-muted text-muted-foreground px-4 py-2 rounded-md">
              Muted
            </div>
            <div className="bg-accent text-accent-foreground px-4 py-2 rounded-md">
              Accent
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};
````

### 3.4 Patterns

**File: `resources/js/stories/Patterns.mdx`**

````mdx
import { Meta } from '@storybook/blocks';

<Meta title="Design System/Patterns" />

# Common Patterns

This guide documents common UI patterns and how to implement them using Kasana components.

## Form Patterns

### Basic Form

```tsx
import { Label } from '@/Components/ui/label';
import { Input } from '@/Components/ui/input';
import { Button } from '@/Components/ui/button';

<form className="space-y-4">
    <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="Enter your email" />
    </div>

    <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" />
    </div>

    <Button type="submit" className="w-full">
        Submit
    </Button>
</form>;
```
````

### Form with Validation

```tsx
import { Label } from '@/Components/ui/label';
import { Input } from '@/Components/ui/input';
import { Button } from '@/Components/ui/button';

<form className="space-y-4">
    <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
            id="email"
            type="email"
            aria-invalid={!!errors.email}
            placeholder="Enter your email"
        />
        {errors.email && (
            <p className="text-sm text-destructive">{errors.email}</p>
        )}
    </div>

    <Button type="submit">Submit</Button>
</form>;
```

## Layout Patterns

### Card Grid

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/card';

<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    <Card>
        <CardHeader>
            <CardTitle>Card 1</CardTitle>
        </CardHeader>
        <CardContent>Content</CardContent>
    </Card>

    <Card>
        <CardHeader>
            <CardTitle>Card 2</CardTitle>
        </CardHeader>
        <CardContent>Content</CardContent>
    </Card>

    <Card>
        <CardHeader>
            <CardTitle>Card 3</CardTitle>
        </CardHeader>
        <CardContent>Content</CardContent>
    </Card>
</div>;
```

### List with Actions

```tsx
import { Button } from '@/Components/ui/button';
import { MoreHorizontal } from 'lucide-react';

<div className="divide-y divide-border">
    <div className="flex items-center justify-between py-3">
        <div>
            <p className="font-medium">Item 1</p>
            <p className="text-sm text-muted-foreground">Description</p>
        </div>
        <Button variant="ghost" size="icon">
            <MoreHorizontal className="size-4" />
        </Button>
    </div>

    <div className="flex items-center justify-between py-3">
        <div>
            <p className="font-medium">Item 2</p>
            <p className="text-sm text-muted-foreground">Description</p>
        </div>
        <Button variant="ghost" size="icon">
            <MoreHorizontal className="size-4" />
        </Button>
    </div>
</div>;
```

## Navigation Patterns

### Breadcrumb Navigation

```tsx
import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbSeparator,
    BreadcrumbPage,
} from '@/Components/ui/breadcrumb';

<Breadcrumb>
    <BreadcrumbList>
        <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
    </BreadcrumbList>
</Breadcrumb>;
```

## Modal Patterns

### Confirmation Dialog

```tsx
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/Components/ui/dialog';
import { Button } from '@/Components/ui/button';

<Dialog open={isOpen} onOpenChange={setIsOpen}>
    <DialogContent>
        <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
                This action cannot be undone. This will permanently delete your
                data.
            </DialogDescription>
        </DialogHeader>
        <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
                Delete
            </Button>
        </DialogFooter>
    </DialogContent>
</Dialog>;
```

## Loading States

### Button Loading

```tsx
import { Button } from '@/Components/ui/button';
import { Loader2 } from 'lucide-react';

<Button disabled={isLoading}>
    {isLoading && <Loader2 className="size-4 animate-spin" />}
    {isLoading ? 'Loading...' : 'Submit'}
</Button>;
```

### Skeleton Loading

```tsx
import { Skeleton } from '@/Components/ui/skeleton';

<div className="space-y-3">
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
</div>;
```

## Empty States

```tsx
import { Button } from '@/Components/ui/button';
import { Plus } from 'lucide-react';

<div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="mb-4 rounded-full bg-muted p-6">
        <Plus className="size-8 text-muted-foreground" />
    </div>
    <h3 className="mb-2 text-lg font-semibold">No items yet</h3>
    <p className="mb-4 text-muted-foreground">
        Get started by creating your first item.
    </p>
    <Button>
        <Plus className="size-4" />
        Create Item
    </Button>
</div>;
```

````

### 3.5 Accessibility

**File: `resources/js/stories/Accessibility.mdx`**

```mdx
import { Meta } from '@storybook/blocks';

<Meta title="Design System/Accessibility" />

# Accessibility Guidelines

Kasana is committed to creating an accessible experience for all users. All components follow WCAG 2.1 AA standards.

## Core Principles

1. **Perceivable** - Information must be presentable to all users
2. **Operable** - Interface must be operable by all users
3. **Understandable** - Information and operation must be understandable
4. **Robust** - Content must be robust enough for assistive technologies

## Keyboard Navigation

All interactive elements must be keyboard accessible:

- **Tab** - Move to next focusable element
- **Shift + Tab** - Move to previous focusable element
- **Enter / Space** - Activate buttons and links
- **Escape** - Close modals and dropdowns
- **Arrow Keys** - Navigate menus and lists

### Focus Management

```tsx
// Always show focus indicators
className="focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"

// Skip to main content
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
````

## Semantic HTML

Use semantic HTML elements for better screen reader support:

```tsx
// ✅ Good - Semantic HTML
<button onClick={handleClick}>Click me</button>
<nav>Navigation content</nav>
<main>Main content</main>

// ❌ Bad - Non-semantic
<div onClick={handleClick}>Click me</div>
<div>Navigation content</div>
<div>Main content</div>
```

## ARIA Attributes

### Labels

All form inputs must have associated labels:

```tsx
import { Label } from '@/Components/ui/label';
import { Input } from '@/Components/ui/input';

// ✅ Good
<div>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</div>

// ❌ Bad - No label
<Input type="email" placeholder="Email" />
```

### Descriptions

Provide helpful descriptions for complex inputs:

```tsx
<div>
    <Label htmlFor="password">Password</Label>
    <Input
        id="password"
        type="password"
        aria-describedby="password-description"
    />
    <p id="password-description" className="text-sm text-muted-foreground">
        Must be at least 8 characters
    </p>
</div>
```

### Error States

Indicate validation errors accessibly:

```tsx
<div>
    <Label htmlFor="email">Email</Label>
    <Input
        id="email"
        type="email"
        aria-invalid={!!error}
        aria-describedby={error ? 'email-error' : undefined}
    />
    {error && (
        <p id="email-error" className="text-sm text-destructive" role="alert">
            {error}
        </p>
    )}
</div>
```

## Color Contrast

All text must meet WCAG AA contrast ratios:

- **Normal text (< 18px):** 4.5:1 minimum
- **Large text (≥ 18px or ≥ 14px bold):** 3:1 minimum
- **Interactive elements:** 3:1 minimum

Our color system is designed to meet these requirements:

```tsx
// ✅ Good contrast
<div className="bg-background text-foreground">High contrast text</div>
<div className="bg-primary text-primary-foreground">High contrast button</div>

// ⚠️ Check contrast
<div className="bg-muted text-muted-foreground">Lower contrast (intentional)</div>
```

## Images and Icons

### Alt Text

Always provide descriptive alt text for images:

```tsx
// ✅ Good
<img src="/logo.png" alt="Kasana household management logo" />

// ✅ Decorative images
<img src="/pattern.png" alt="" role="presentation" />

// ❌ Bad
<img src="/logo.png" />
```

### Icon-Only Buttons

Provide accessible labels for icon-only buttons:

```tsx
import { Button } from '@/Components/ui/button';
import { X } from 'lucide-react';

// ✅ Good
<Button variant="ghost" size="icon" aria-label="Close dialog">
  <X className="size-4" />
</Button>

// ❌ Bad - No accessible label
<Button variant="ghost" size="icon">
  <X className="size-4" />
</Button>
```

## Screen Reader Support

### Landmarks

Use ARIA landmarks for page structure:

```tsx
<div>
    <header>
        <nav aria-label="Main navigation">...</nav>
    </header>

    <main id="main-content">
        <h1>Page Title</h1>
        ...
    </main>

    <aside aria-label="Sidebar">...</aside>

    <footer>...</footer>
</div>
```

### Live Regions

Announce dynamic content changes:

```tsx
// Success messages
<div role="status" aria-live="polite" className="sr-only">
  {message}
</div>

// Error messages
<div role="alert" aria-live="assertive" className="sr-only">
  {error}
</div>
```

### Screen Reader Only Content

Hide content visually but keep it accessible:

```tsx
// Using Tailwind's sr-only utility
<span className="sr-only">Additional context for screen readers</span>

// Show on focus (for skip links)
<a href="#main" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

## Modal Dialogs

Properly manage focus in modals:

```tsx
import { Dialog } from '@/Components/ui/dialog';

// Dialog component handles:
// - Focus trap (Tab cycles within modal)
// - Focus return (returns to trigger on close)
// - Escape key to close
// - Click outside to close
// - aria-modal="true"
// - role="dialog"
```

## Testing Checklist

- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA standards
- [ ] All images have alt text
- [ ] Form inputs have labels
- [ ] Error messages are announced to screen readers
- [ ] Modal focus is trapped and restored
- [ ] Content structure uses semantic HTML
- [ ] ARIA attributes are used correctly
- [ ] Tested with screen reader (VoiceOver, NVDA, JAWS)

## Tools

- **axe DevTools** - Browser extension for accessibility testing
- **Lighthouse** - Built into Chrome DevTools
- **WAVE** - Web accessibility evaluation tool
- **Screen Readers:**
    - macOS: VoiceOver (Cmd + F5)
    - Windows: NVDA (free), JAWS
    - Mobile: VoiceOver (iOS), TalkBack (Android)

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Radix UI Accessibility](https://www.radix-ui.com/primitives/docs/overview/accessibility)

````

---

## Phase 4: Implementation Workflow

### 4.1 Component-by-Component Strategy

**Order of Implementation:**

1. **Foundation (Week 1)**
   - Button ✓ (Example provided)
   - Input
   - Label
   - Checkbox

2. **Forms (Week 2)**
   - Select
   - Textarea (if exists)
   - Radio (if exists)
   - Switch (if exists)

3. **Layout (Week 3)**
   - Card
   - Separator
   - Sheet
   - Dialog

4. **Navigation (Week 4)**
   - Breadcrumb
   - NavigationMenu
   - Tabs (if exists)

5. **Feedback (Week 5)**
   - Alert
   - Badge
   - Skeleton
   - Tooltip

6. **Complex (Week 6)**
   - DropdownMenu
   - Sidebar
   - Collapsible
   - Toggle/ToggleGroup

7. **Application (Week 7)**
   - app-logo
   - user-info
   - app-content
   - heading-small

### 4.2 Daily Workflow

**Development Process:**

```bash
# Terminal 1: Start Storybook
npm run storybook

# Terminal 2: Start Laravel dev server
composer run dev

# Terminal 3: Run type checking (optional)
npm run test:types
````

**For Each Component:**

1. **Open component file** in `resources/js/Components/ui/[component].tsx`
2. **Review component structure**
    - Check all variants
    - Identify missing props
    - Note any hardcoded values

3. **Create story file** alongside component
    - Use template from Phase 2
    - Document all variants
    - Add examples with icons, loading states, etc.

4. **View in Storybook**
    - Open http://localhost:6006
    - Test all variants
    - Toggle light/dark mode
    - Check responsiveness

5. **Refine component** (if needed)
    - Add missing variants
    - Improve TypeScript types
    - Add JSDoc comments

6. **Document patterns**
    - Add usage examples to MDX files
    - Document edge cases
    - Add to relevant pattern guides

### 4.3 Testing in Storybook

**Visual Testing Checklist:**

- [ ] All variants render correctly
- [ ] Light mode displays properly
- [ ] Dark mode displays properly
- [ ] Responsive layouts work
- [ ] Focus states are visible
- [ ] Hover states work
- [ ] Disabled states display correctly
- [ ] Loading states animate
- [ ] Icons align properly
- [ ] Text truncates/wraps as expected

### 4.4 Integration with Laravel

**Using components in Laravel pages:**

```tsx
// resources/js/pages/Dashboard.tsx
import { Button } from '@/Components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/card';

export default function Dashboard() {
    return (
        <div className="p-6">
            <Card>
                <CardHeader>
                    <CardTitle>Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button>Action</Button>
                </CardContent>
            </Card>
        </div>
    );
}
```

---

## Phase 5: Advanced Features

### 5.1 Component Composition Examples

**Create composite component stories:**

**File: `resources/js/stories/Examples/LoginForm.stories.tsx`**

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/Components/ui/card';

const meta = {
  title: 'Examples/Login Form',
  parameters: {
    layout: 'centered',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your credentials to continue</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="name@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button className="w-full">Sign In</Button>
        <Button variant="link" className="w-full">
          Forgot password?
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const WithErrors: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your credentials to continue</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            aria-invalid
            defaultValue="invalid-email"
          />
          <p className="text-sm text-destructive">Please enter a valid email</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button className="w-full">Sign In</Button>
        <Button variant="link" className="w-full">
          Forgot password?
        </Button>
      </CardFooter>
    </Card>
  ),
};
```

### 5.2 Playground Stories

**Create interactive playgrounds:**

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
    title: 'UI/Button',
    component: Button,
    argTypes: {
        variant: { control: 'select' },
        size: { control: 'select' },
        disabled: { control: 'boolean' },
        children: { control: 'text' },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive playground
export const Playground: Story = {
    args: {
        variant: 'default',
        size: 'default',
        children: 'Button',
    },
};
```

### 5.3 Responsive Testing

**Add viewport testing:**

```typescript
export const ResponsiveGrid: Story = {
  parameters: {
    viewport: {
      viewports: {
        mobile: { name: 'Mobile', styles: { width: '375px', height: '667px' } },
        tablet: { name: 'Tablet', styles: { width: '768px', height: '1024px' } },
        desktop: { name: 'Desktop', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Components */}
    </div>
  ),
};
```

---

## Phase 6: Deployment & Maintenance

### 6.1 Build Storybook for Production

```bash
# Build static Storybook
npm run build-storybook

# Output: storybook-static/
# Deploy to: public/storybook/ for Laravel hosting
npm run storybook:build
```

**Host Storybook on Laravel subdomain:**

```nginx
# nginx config
location /storybook {
    alias /path/to/kasana/public/storybook;
    try_files $uri $uri/ =404;
}
```

Access at: `https://kasana.app/storybook`

### 6.2 CI/CD Integration

**GitHub Actions workflow example:**

```yaml
# .github/workflows/storybook.yml
name: Build Storybook

on:
    push:
        branches: [main]
    pull_request:

jobs:
    build:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v3
            - uses: actions/setup-node@v3
              with:
                  node-version: '20'
            - run: npm ci
            - run: npm run build-storybook
            - uses: actions/upload-artifact@v3
              with:
                  name: storybook
                  path: storybook-static/
```

### 6.3 Maintenance Guidelines

**When adding new components:**

1. Create component in `resources/js/Components/ui/`
2. Create story file immediately
3. Document in relevant MDX file
4. Add to pattern guide if applicable

**When updating components:**

1. Update component code
2. Update story file with new variants
3. Update documentation
4. Check Storybook renders correctly

**Regular reviews:**

- Monthly: Review and update design tokens
- Quarterly: Audit accessibility compliance
- As needed: Add new patterns and examples

---

## Troubleshooting

### Common Issues

**Issue: Tailwind styles not loading in Storybook**

Solution: Ensure `resources/css/app.css` is imported in `.storybook/preview.tsx`

```typescript
import '../resources/css/app.css';
```

**Issue: Path alias `@/*` not working**

Solution: Check `.storybook/main.ts` viteFinal configuration:

```typescript
viteFinal: async (config) => {
  return mergeConfig(config, {
    resolve: {
      alias: {
        '@': '/resources/js',  // Must be absolute path
      },
    },
  });
},
```

**Issue: Dark mode not working**

Solution: Verify `withThemeByClassName` decorator in `.storybook/preview.tsx`:

```typescript
withThemeByClassName({
    themes: {
        light: '', // No class for light mode
        dark: 'dark', // 'dark' class for dark mode
    },
    defaultTheme: 'light',
});
```

**Issue: TypeScript errors in stories**

Solution: Ensure `.storybook/tsconfig.json` extends main tsconfig and includes story files

---

## Resources

### Documentation

- [Storybook Docs](https://storybook.js.org/docs/react/get-started/introduction)
- [ShadCN UI](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/primitives/docs/overview/introduction)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [CVA Docs](https://cva.style/docs)

### Tools

- [Storybook Addons](https://storybook.js.org/addons)
- [Chromatic](https://www.chromatic.com/) - Visual regression testing
- [Figma Plugin](https://www.figma.com/community/plugin/1056265616080331589/Storybook-Connect) - Sync with Figma designs

---

## Next Steps

1. ✅ Install Storybook dependencies
2. ✅ Create configuration files
3. ✅ Set up component scaffolding script
4. ✅ Create MDX documentation files
5. ⏳ Start with Button component story (example provided)
6. ⏳ Create stories for remaining foundation components
7. ⏳ Build out pattern library
8. ⏳ Deploy Storybook to production

---

## Changelog

**v1.0 (Feb 6, 2026)**

- Initial implementation plan
- Complete setup instructions
- Component templates
- MDX documentation structure
- Workflow guidelines
