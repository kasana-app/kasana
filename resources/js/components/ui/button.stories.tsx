import type { Meta, StoryObj } from '@storybook/react-vite';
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

/**
 * Light vs Dark mode comparison for all button variants
 * Ensures proper contrast in both themes
 */
export const ThemeComparison: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-8">
      {/* Light Mode */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Light Mode</h2>
        <div className="space-y-3 rounded-lg border border-border bg-background p-6">
          <Button variant="default" className="w-full">Default (Primary)</Button>
          <Button variant="secondary" className="w-full">Secondary</Button>
          <Button variant="outline" className="w-full">Outline</Button>
          <Button variant="ghost" className="w-full">Ghost</Button>
          <Button variant="destructive" className="w-full">Destructive</Button>
          <Button variant="link" className="w-full">Link</Button>
        </div>
      </div>

      {/* Dark Mode */}
      <div className="dark space-y-4">
        <h2 className="text-xl font-semibold">Dark Mode</h2>
        <div className="space-y-3 rounded-lg border border-border bg-background p-6">
          <Button variant="default" className="w-full">Default (Primary)</Button>
          <Button variant="secondary" className="w-full">Secondary</Button>
          <Button variant="outline" className="w-full">Outline</Button>
          <Button variant="ghost" className="w-full">Ghost</Button>
          <Button variant="destructive" className="w-full">Destructive</Button>
          <Button variant="link" className="w-full">Link</Button>
        </div>
      </div>
    </div>
  ),
};

/**
 * Kasana-branded buttons using Terracotta and Sage colors
 */
export const KasanaExamples: Story = {
  render: () => (
    <div className="space-y-6">
      {/* Primary Actions */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Primary Actions</h3>
        <div className="flex gap-2">
          <Button variant="default">Mark Complete</Button>
          <Button variant="default">Add Task</Button>
          <Button variant="default">Save Changes</Button>
        </div>
      </div>

      {/* Secondary Actions */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Secondary Actions</h3>
        <div className="flex gap-2">
          <Button variant="secondary">View Details</Button>
          <Button variant="secondary">Edit Task</Button>
          <Button variant="outline">Cancel</Button>
        </div>
      </div>

      {/* Ghost Buttons (In-context) */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Subtle Actions</h3>
        <div className="flex gap-2">
          <Button variant="ghost">Skip</Button>
          <Button variant="ghost">Remind Later</Button>
          <Button variant="link">Learn more</Button>
        </div>
      </div>

      {/* Destructive */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Destructive Actions</h3>
        <div className="flex gap-2">
          <Button variant="destructive">Delete Task</Button>
          <Button variant="destructive">Remove Member</Button>
        </div>
      </div>
    </div>
  ),
};
