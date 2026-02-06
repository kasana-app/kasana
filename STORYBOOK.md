# Storybook Setup Guide for Kasana

This guide will help you get Storybook up and running for the Kasana design system.

## Quick Start

### 1. Install Dependencies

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

### 2. Create Storybook Configuration

Create `.storybook/main.ts`:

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

Create `.storybook/preview.tsx`:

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

Create `.storybook/tsconfig.json`:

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

### 3. Add Scripts to package.json

```json
{
    "scripts": {
        "storybook": "storybook dev -p 6006",
        "build-storybook": "storybook build",
        "storybook:build": "storybook build -o public/storybook",
        "new:component": "node scripts/new-component.js"
    }
}
```

### 4. Update .gitignore

```
# Storybook
storybook-static/
.storybook/build-info.json
```

## Running Storybook

### Development

Start Storybook in development mode:

```bash
npm run storybook
```

Visit http://localhost:6006

### Development with Laravel

Run both Storybook and Laravel simultaneously:

```bash
# Terminal 1: Laravel dev server
composer run dev

# Terminal 2: Storybook
npm run storybook
```

### Production Build

Build static Storybook for deployment:

```bash
npm run build-storybook
# Output: storybook-static/

# Or build to public/storybook/ for Laravel hosting
npm run storybook:build
```

## Creating Stories

### Manual Story Creation

Create a story file alongside your component:

```typescript
// resources/js/Components/ui/button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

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
            options: [
                'default',
                'destructive',
                'outline',
                'secondary',
                'ghost',
                'link',
            ],
        },
        size: {
            control: 'select',
            options: ['default', 'sm', 'lg', 'icon'],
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
```

### Using the Component Generator

Generate a new component with story file:

```bash
npm run new:component Alert
```

This creates:

- `resources/js/Components/ui/alert.tsx` - Component file
- `resources/js/Components/ui/alert.stories.tsx` - Story file

## Documentation

Documentation files are located in `resources/js/stories/`:

- **Introduction.mdx** - Welcome and overview
- **DesignTokens.mdx** - Colors, typography, spacing
- **Patterns.mdx** - Common UI patterns
- **Accessibility.mdx** - Accessibility guidelines

View the full implementation plan in `specs/plans/storybook-implementation.md`

## Component-by-Component Workflow

1. **Choose a component** from `resources/js/Components/ui/`
2. **Create story file** (or use generator)
3. **Run Storybook** and view the component
4. **Document all variants** in the story
5. **Test in both themes** (light/dark)
6. **Refine if needed**
7. **Move to next component**

### Recommended Order

Start with foundation components:

1. Button ✓
2. Input
3. Label
4. Checkbox
5. Card
6. Badge
7. Alert
8. ...and so on

## Tips

### Testing Dark Mode

Use the theme toggle in the Storybook toolbar to switch between light and dark mode.

### Copying Code

Use the "Show code" button in each story to copy example code.

### Responsive Testing

Use the viewport addon to test different screen sizes.

### Measuring Spacing

Enable the "Measure" addon to see spacing between elements.

### Outlining Elements

Enable the "Outline" addon to debug layout issues.

## Troubleshooting

### Styles Not Loading

Ensure `resources/css/app.css` is imported in `.storybook/preview.tsx`:

```typescript
import '../resources/css/app.css';
```

### Path Aliases Not Working

Check `.storybook/main.ts` viteFinal configuration has the correct alias:

```typescript
resolve: {
  alias: {
    '@': '/resources/js',
  },
},
```

### TypeScript Errors

Ensure `.storybook/tsconfig.json` exists and extends the main tsconfig.

## Resources

- [Full Implementation Plan](specs/plans/storybook-implementation.md)
- [Storybook Documentation](https://storybook.js.org/docs/react/get-started/introduction)
- [ShadCN UI](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/primitives/docs/overview/introduction)
- [Tailwind CSS v4](https://tailwindcss.com/docs)

## Next Steps

1. ✅ Install dependencies
2. ✅ Create configuration files
3. ✅ Add scripts to package.json
4. ⏳ Run `npm run storybook`
5. ⏳ Start creating stories for existing components
6. ⏳ Build out pattern library

For detailed instructions, see `specs/plans/storybook-implementation.md`
