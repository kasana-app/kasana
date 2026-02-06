import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../atoms/Heading';
import { TaskCheckbox } from '../atoms/TaskCheckbox';
import { TaskContent } from './TaskContent';
import { TaskMeta } from './TaskMeta';
import { TaskStatus } from './TaskStatus';

/**
 * TaskContent displays task title and optional description with completion styling.
 *
 * ## Usage
 *
 * Use TaskContent to display task information:
 * - Task title with proper typography
 * - Optional description for additional context
 * - Line-through styling when completed
 * - Text truncation for long content
 *
 * ### Design Principles
 * - **Semantic HTML**: Uses proper heading or paragraph tags
 * - **Completion State**: Line-through and muted colors when done
 * - **Flexible**: Works with or without description
 * - **Truncation**: Handles long text gracefully
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 121-144
 */
const meta: Meta<typeof TaskContent> = {
    title: 'Molecules/Task/TaskContent',
    component: TaskContent,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Wrapper for task title and description with completion styling and text truncation support.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        title: {
            control: 'text',
            description: 'Task title/name',
        },
        description: {
            control: 'text',
            description: 'Optional task description',
        },
        completed: {
            control: 'boolean',
            description: 'Whether task is completed (adds line-through)',
        },
        truncate: {
            control: 'boolean',
            description: 'Truncate long text with ellipsis',
        },
        useHeading: {
            control: 'boolean',
            description: 'Use heading for title (default: true)',
        },
        headingLevel: {
            control: 'select',
            options: [1, 2, 3, 4, 5, 6],
            description: 'Heading level when useHeading is true',
        },
    },
};

export default meta;
type Story = StoryObj<typeof TaskContent>;

// ============================================================================
// Basic Examples
// ============================================================================

export const Default: Story = {
    args: {
        title: 'Clean kitchen counters',
    },
};

export const WithDescription: Story = {
    args: {
        title: 'Deep clean bathroom',
        description: 'Include shower, sink, mirror, and floor',
    },
};

export const Completed: Story = {
    args: {
        title: 'Take out trash',
        completed: true,
    },
};

export const CompletedWithDescription: Story = {
    args: {
        title: 'Vacuum living room',
        description: 'Under furniture and along baseboards',
        completed: true,
    },
};

// ============================================================================
// Truncation Examples
// ============================================================================

export const LongTitle: Story = {
    args: {
        title: 'Deep clean the entire kitchen including all cabinets, drawers, appliances, and countertops with special attention to grease buildup',
    },
    decorators: [
        (Story) => (
            <div style={{ width: '400px' }}>
                <Story />
            </div>
        ),
    ],
};

export const LongTitleTruncated: Story = {
    args: {
        title: 'Deep clean the entire kitchen including all cabinets, drawers, appliances, and countertops with special attention to grease buildup',
        truncate: true,
    },
    decorators: [
        (Story) => (
            <div style={{ width: '400px' }}>
                <Story />
            </div>
        ),
    ],
};

export const LongDescription: Story = {
    args: {
        title: 'Spring cleaning',
        description:
            'Complete deep clean of all rooms including dusting, vacuuming, mopping, window washing, and organizing. Pay special attention to areas that are normally hard to reach.',
    },
    decorators: [
        (Story) => (
            <div style={{ width: '400px' }}>
                <Story />
            </div>
        ),
    ],
};

export const LongDescriptionTruncated: Story = {
    args: {
        title: 'Spring cleaning',
        description:
            'Complete deep clean of all rooms including dusting, vacuuming, mopping, window washing, and organizing. Pay special attention to areas that are normally hard to reach.',
        truncate: true,
    },
    decorators: [
        (Story) => (
            <div style={{ width: '400px' }}>
                <Story />
            </div>
        ),
    ],
};

// ============================================================================
// Completion States
// ============================================================================

export const CompletionStates: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="rounded-xl bg-stone-100 p-4 dark:bg-stone-900">
                <Heading
                    level={3}
                    className="mb-4 text-stone-950 dark:text-stone-100"
                >
                    Active Tasks
                </Heading>
                <div className="space-y-3">
                    <TaskContent title="Clean kitchen counters" />
                    <TaskContent
                        title="Wipe down appliances"
                        description="Microwave, oven, and refrigerator"
                    />
                    <TaskContent title="Organize pantry" />
                </div>
            </div>

            <div className="rounded-xl bg-stone-100 p-4 dark:bg-stone-900">
                <Heading
                    level={3}
                    className="mb-4 text-stone-950 dark:text-stone-100"
                >
                    Completed Tasks
                </Heading>
                <div className="space-y-3">
                    <TaskContent title="Take out trash" completed />
                    <TaskContent
                        title="Load dishwasher"
                        description="All dishes from dinner"
                        completed
                    />
                    <TaskContent title="Sweep floor" completed />
                </div>
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

// ============================================================================
// With Other Components
// ============================================================================

export const CompleteTaskCard: Story = {
    render: () => (
        <div className="w-[500px] space-y-3">
            {[
                {
                    title: 'Clean kitchen counters',
                    description: 'Wipe down all surfaces and organize items',
                    room: 'kitchen' as const,
                    duration: '10 min',
                    status: 'todo' as const,
                    completed: false,
                },
                {
                    title: 'Scrub bathroom sink',
                    description: 'Use bathroom cleaner and scrub thoroughly',
                    room: 'bathroom' as const,
                    duration: '5 min',
                    status: 'in-progress' as const,
                    completed: false,
                },
                {
                    title: 'Vacuum living room',
                    room: 'living-room' as const,
                    duration: '15 min',
                    status: 'done' as const,
                    completed: true,
                },
            ].map((task, index) => (
                <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl bg-stone-100 p-4 dark:bg-stone-900"
                >
                    <TaskCheckbox checked={task.completed} />
                    <div className="min-w-0 flex-1">
                        <TaskContent
                            title={task.title}
                            description={task.description}
                            completed={task.completed}
                        />
                        <div className="mt-2">
                            <TaskMeta
                                room={task.room}
                                duration={task.duration}
                                size="sm"
                            />
                        </div>
                    </div>
                    <TaskStatus status={task.status} size="md" />
                </div>
            ))}
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const SimpleTaskList: Story = {
    render: () => (
        <div className="w-[450px] rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
            <Heading
                level={2}
                className="mb-4 text-stone-950 dark:text-stone-100"
            >
                Today's Tasks
            </Heading>

            <div className="space-y-2">
                {[
                    { title: 'Clean kitchen counters', completed: false },
                    { title: 'Take out trash', completed: true },
                    { title: 'Vacuum living room', completed: false },
                    { title: 'Load dishwasher', completed: true },
                    { title: 'Wipe bathroom mirror', completed: false },
                ].map((task, index) => (
                    <div
                        key={index}
                        className="flex items-start gap-3 rounded-lg bg-stone-200 p-3 dark:bg-stone-800"
                    >
                        <TaskCheckbox checked={task.completed} />
                        <TaskContent
                            title={task.title}
                            completed={task.completed}
                            useHeading={false}
                        />
                    </div>
                ))}
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const DetailedTaskList: Story = {
    render: () => (
        <div className="w-[600px] rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
            <Heading
                level={2}
                className="mb-4 text-stone-950 dark:text-stone-100"
            >
                Kitchen Cleaning Plan
            </Heading>

            <div className="space-y-3">
                {[
                    {
                        title: 'Clean countertops',
                        description:
                            'Remove all items and wipe with disinfectant',
                        completed: true,
                    },
                    {
                        title: 'Deep clean appliances',
                        description:
                            'Microwave inside and out, oven racks, refrigerator shelves',
                        completed: false,
                    },
                    {
                        title: 'Organize cabinets',
                        description:
                            'Check expiration dates and group similar items',
                        completed: false,
                    },
                    {
                        title: 'Mop floor',
                        description:
                            'Move furniture and clean under appliances',
                        completed: false,
                    },
                ].map((task, index) => (
                    <div
                        key={index}
                        className="flex items-start gap-3 rounded-xl bg-stone-200 p-4 dark:bg-stone-800"
                    >
                        <TaskCheckbox checked={task.completed} />
                        <TaskContent
                            title={task.title}
                            description={task.description}
                            completed={task.completed}
                            headingLevel={4}
                        />
                    </div>
                ))}
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

// ============================================================================
// Heading Levels
// ============================================================================

export const HeadingLevels: Story = {
    render: () => (
        <div className="space-y-4">
            {([1, 2, 3, 4, 5, 6] as const).map((level) => (
                <div
                    key={level}
                    className="rounded-lg bg-stone-100 p-3 dark:bg-stone-900"
                >
                    <TaskContent
                        title={`Heading Level ${level} - Clean kitchen`}
                        description={`This task uses heading level ${level}`}
                        headingLevel={level}
                    />
                </div>
            ))}
        </div>
    ),
};

export const TextVariant: Story = {
    render: () => (
        <div className="space-y-3">
            <div className="rounded-lg bg-stone-100 p-3 dark:bg-stone-900">
                <TaskContent
                    title="With Heading (default)"
                    description="Uses Heading component for title"
                    useHeading={true}
                />
            </div>
            <div className="rounded-lg bg-stone-100 p-3 dark:bg-stone-900">
                <TaskContent
                    title="With Text"
                    description="Uses Text component for title"
                    useHeading={false}
                />
            </div>
        </div>
    ),
};

// ============================================================================
// Responsive Example
// ============================================================================

export const ResponsiveGrid: Story = {
    render: () => (
        <div className="grid gap-3 sm:grid-cols-2">
            {[
                'Clean kitchen',
                'Vacuum bedroom',
                'Wipe bathroom',
                'Organize closet',
                'Dust living room',
                'Mop floors',
            ].map((title, index) => (
                <div
                    key={index}
                    className="rounded-lg bg-stone-100 p-3 dark:bg-stone-900"
                >
                    <TaskContent title={title} truncate useHeading={false} />
                </div>
            ))}
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

// ============================================================================
// Edge Cases
// ============================================================================

export const VeryShortTitle: Story = {
    args: {
        title: 'Clean',
    },
};

export const OnlyEmoji: Story = {
    args: {
        title: '🧹 🧽 🧴',
        description: 'Cleaning supplies checklist',
    },
};

export const NumbersAndSpecialChars: Story = {
    args: {
        title: 'Clean 3x per week @ 9:00 AM',
        description: 'Recurring task #1234 - [PRIORITY]',
    },
};
