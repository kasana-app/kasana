#!/usr/bin/env node
/* global process */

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
