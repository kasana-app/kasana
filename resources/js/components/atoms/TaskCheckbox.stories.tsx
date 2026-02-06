import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { TaskCheckbox } from './TaskCheckbox';
import { Text } from './Text';

const meta = {
    title: 'Atoms/Input/TaskCheckbox',
    component: TaskCheckbox,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'The most important atom in Kasana - appears in every TaskCard. Features Framer Motion animations, spring physics, and satisfying micro-interactions.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        checked: {
            control: 'boolean',
            description: 'Whether the checkbox is checked',
        },
        variant: {
            control: 'select',
            options: ['default', 'overdue', 'due-today'],
            description: 'Visual variant based on task state',
        },
        disabled: {
            control: 'boolean',
            description: 'Disabled state',
        },
    },
} satisfies Meta<typeof TaskCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default unchecked state
 */
export const Default: Story = {
    args: {
        checked: false,
        variant: 'default',
    },
};

/**
 * Checked state with checkmark animation
 */
export const Checked: Story = {
    args: {
        checked: true,
        variant: 'default',
    },
};

/**
 * Overdue variant - pulsing animation to draw attention
 */
export const Overdue: Story = {
    args: {
        checked: false,
        variant: 'overdue',
    },
};

/**
 * Due today variant - terracotta border accent
 */
export const DueToday: Story = {
    args: {
        checked: false,
        variant: 'due-today',
    },
};

/**
 * Disabled state
 */
export const Disabled: Story = {
    args: {
        checked: false,
        disabled: true,
    },
};

/**
 * Disabled and checked
 */
export const DisabledChecked: Story = {
    args: {
        checked: true,
        disabled: true,
    },
};

/**
 * Interactive playground - click to see animations
 */
export const Interactive: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { checked: false } as any,
    render: (args) => {
        const [checked, setChecked] = useState(args.checked || false);

        return (
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <TaskCheckbox
                        checked={checked}
                        onCheckedChange={setChecked}
                        variant={args.variant}
                        disabled={args.disabled}
                    />
                    <Text>Click me to see the animation!</Text>
                </div>
                <div className="text-sm text-muted-foreground">
                    State: {checked ? 'Checked ✓' : 'Unchecked'}
                </div>
            </div>
        );
    },
};

/**
 * All variants side by side
 */
export const AllVariants: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { checked: false } as any,
    render: () => (
        <div className="space-y-6">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Unchecked States
                </Text>
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={false} variant="default" />
                        <Text size="xs" variant="muted">
                            Default
                        </Text>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={false} variant="overdue" />
                        <Text size="xs" variant="muted">
                            Overdue
                        </Text>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={false} variant="due-today" />
                        <Text size="xs" variant="muted">
                            Due Today
                        </Text>
                    </div>
                </div>
            </div>

            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Checked States
                </Text>
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={true} variant="default" />
                        <Text size="xs" variant="muted">
                            Default
                        </Text>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={true} variant="overdue" />
                        <Text size="xs" variant="muted">
                            Overdue
                        </Text>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={true} variant="due-today" />
                        <Text size="xs" variant="muted">
                            Due Today
                        </Text>
                    </div>
                </div>
            </div>

            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Disabled States
                </Text>
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={false} disabled />
                        <Text size="xs" variant="muted">
                            Disabled
                        </Text>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <TaskCheckbox checked={true} disabled />
                        <Text size="xs" variant="muted">
                            Disabled
                        </Text>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Real-world Kasana TaskCard example
 */
export const InTaskCard: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { checked: false } as any,
    render: () => {
        const [task1, setTask1] = useState(false);
        const [task2, setTask2] = useState(false);
        const [task3, setTask3] = useState(true);

        return (
            <div className="w-80 space-y-3">
                <Text size="lg" weight="semibold" className="mb-4">
                    Today's Tasks
                </Text>

                {/* Task 1: Default */}
                <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent">
                    <TaskCheckbox
                        checked={task1}
                        onCheckedChange={setTask1}
                        variant="default"
                        className="mt-0.5"
                    />
                    <div className="flex-1">
                        <Text
                            weight="medium"
                            className={task1 ? 'line-through opacity-60' : ''}
                        >
                            Clean kitchen counters
                        </Text>
                        <Text size="sm" variant="muted" className="mt-1">
                            🍳 Kitchen · 10 min
                        </Text>
                    </div>
                </div>

                {/* Task 2: Overdue */}
                <div className="flex items-start gap-3 rounded-lg border-l-4 border-terracotta-500 bg-card p-4 transition-colors hover:bg-accent">
                    <TaskCheckbox
                        checked={task2}
                        onCheckedChange={setTask2}
                        variant="overdue"
                        className="mt-0.5"
                    />
                    <div className="flex-1">
                        <Text weight="medium">Take out trash</Text>
                        <Text size="sm" variant="overdue" className="mt-1">
                            🏠 General · 5 min · Overdue
                        </Text>
                    </div>
                </div>

                {/* Task 3: Completed */}
                <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 opacity-60 transition-colors hover:bg-accent">
                    <TaskCheckbox
                        checked={task3}
                        onCheckedChange={setTask3}
                        variant="default"
                        className="mt-0.5"
                    />
                    <div className="flex-1">
                        <Text weight="medium" className="line-through">
                            Vacuum living room
                        </Text>
                        <Text size="sm" variant="muted" className="mt-1">
                            🛋️ Living Room · 15 min
                        </Text>
                    </div>
                </div>
            </div>
        );
    },
};

/**
 * Animation showcase - shows the spring physics and timing
 */
export const AnimationShowcase: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { checked: false } as any,
    render: () => {
        const [checked, setChecked] = useState(false);

        return (
            <div className="flex flex-col items-center space-y-6">
                <div className="space-y-2 text-center">
                    <Text size="lg" weight="semibold">
                        Animation Demo
                    </Text>
                    <Text size="sm" variant="muted">
                        Click to see the spring physics and scaling
                    </Text>
                </div>

                <div className="flex h-40 w-40 items-center justify-center rounded-lg border-2 border-dashed border-border">
                    <TaskCheckbox
                        checked={checked}
                        onCheckedChange={setChecked}
                        className="scale-150"
                    />
                </div>

                <div className="space-y-1 text-center">
                    <Text size="sm" weight="medium">
                        Animation Features:
                    </Text>
                    <Text size="xs" variant="muted">
                        ✓ Spring physics (stiffness: 500, damping: 15)
                    </Text>
                    <Text size="xs" variant="muted">
                        ✓ Scale animation on check/uncheck
                    </Text>
                    <Text size="xs" variant="muted">
                        ✓ Tap feedback (scale: 0.95)
                    </Text>
                    <Text size="xs" variant="muted">
                        ✓ Checkmark rotates from -45° to 0°
                    </Text>
                </div>
            </div>
        );
    },
};
