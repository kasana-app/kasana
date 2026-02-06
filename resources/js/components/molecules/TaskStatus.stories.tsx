import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';
import { TaskMeta } from './TaskMeta';
import { TaskStatus } from './TaskStatus';

/**
 * TaskStatus displays visual indicators for task states using circles with different fill levels.
 *
 * ## Usage
 *
 * Use TaskStatus to show task state at a glance:
 * - Empty circle (○) - Todo / Not started
 * - Half-filled circle (◉) - In progress
 * - Filled circle (●) - Done / Completed
 *
 * ### Design Principles
 * - **Visual Clarity**: Three distinct states are easy to differentiate
 * - **Color-Coded**: Stone for todo, terracotta for in-progress, sage for done
 * - **Accessible**: Includes ARIA labels for screen readers
 * - **Compact**: Small footprint works in dense layouts
 *
 * Common use cases: task lists, kanban boards, progress tracking, dashboard widgets
 */
const meta: Meta<typeof TaskStatus> = {
    title: 'Molecules/Task/TaskStatus',
    component: TaskStatus,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Visual task state indicator using filled circles: ○ (todo), ◉ (in-progress), ● (done)',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        status: {
            control: 'select',
            options: ['todo', 'in-progress', 'done'],
            description: 'Task state',
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Size variant',
        },
        label: {
            control: 'text',
            description:
                'Custom ARIA label (defaults: "Not started", "In progress", "Completed")',
        },
    },
};

export default meta;
type Story = StoryObj<typeof TaskStatus>;

// ============================================================================
// Basic Examples
// ============================================================================

export const Todo: Story = {
    args: {
        status: 'todo',
        size: 'md',
    },
};

export const InProgress: Story = {
    args: {
        status: 'in-progress',
        size: 'md',
    },
};

export const Done: Story = {
    args: {
        status: 'done',
        size: 'md',
    },
};

// ============================================================================
// All States
// ============================================================================

export const AllStates: Story = {
    render: () => (
        <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-2">
                <TaskStatus status="todo" size="lg" />
                <Text size="sm" variant="muted">
                    Todo
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <TaskStatus status="in-progress" size="lg" />
                <Text size="sm" variant="muted">
                    In Progress
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <TaskStatus status="done" size="lg" />
                <Text size="sm" variant="muted">
                    Done
                </Text>
            </div>
        </div>
    ),
};

// ============================================================================
// Size Variants
// ============================================================================

export const AllSizes: Story = {
    render: () => (
        <div className="space-y-6">
            {(['todo', 'in-progress', 'done'] as const).map((status) => (
                <div key={status}>
                    <Text size="sm" variant="muted" className="mb-3 capitalize">
                        {status.replace('-', ' ')}
                    </Text>
                    <div className="flex items-center gap-4">
                        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(
                            (size) => (
                                <div
                                    key={size}
                                    className="flex flex-col items-center gap-2"
                                >
                                    <TaskStatus status={status} size={size} />
                                    <Text size="xs" variant="muted">
                                        {size}
                                    </Text>
                                </div>
                            ),
                        )}
                    </div>
                </div>
            ))}
        </div>
    ),
};

// ============================================================================
// Real-World Examples
// ============================================================================

export const TaskListWithStatus: Story = {
    render: () => (
        <div className="w-[500px] rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
            <Heading
                level={2}
                className="mb-4 text-stone-950 dark:text-stone-100"
            >
                Kitchen Tasks
            </Heading>

            <div className="space-y-3">
                {[
                    {
                        name: 'Clean counters',
                        room: 'kitchen' as const,
                        duration: '10 min',
                        status: 'done' as const,
                    },
                    {
                        name: 'Wipe stove',
                        room: 'kitchen' as const,
                        duration: '5 min',
                        status: 'in-progress' as const,
                    },
                    {
                        name: 'Mop floor',
                        room: 'kitchen' as const,
                        duration: '15 min',
                        status: 'todo' as const,
                    },
                    {
                        name: 'Clean sink',
                        room: 'kitchen' as const,
                        duration: '5 min',
                        status: 'todo' as const,
                    },
                ].map((task, index) => (
                    <div
                        key={index}
                        className="flex items-start gap-3 rounded-xl bg-stone-200 p-4 dark:bg-stone-800"
                    >
                        <TaskStatus status={task.status} size="md" />
                        <div className="min-w-0 flex-1">
                            <Text
                                size="base"
                                weight="medium"
                                className={
                                    task.status === 'done'
                                        ? 'text-stone-600 line-through dark:text-stone-500'
                                        : 'text-stone-950 dark:text-stone-100'
                                }
                            >
                                {task.name}
                            </Text>
                            <div className="mt-1">
                                <TaskMeta
                                    room={task.room}
                                    duration={task.duration}
                                    size="sm"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const ProgressTracker: Story = {
    render: () => (
        <div className="w-[400px] rounded-xl bg-stone-100 p-5 dark:bg-stone-900">
            <div className="mb-4 flex items-center justify-between">
                <Heading
                    level={3}
                    className="text-stone-950 dark:text-stone-100"
                >
                    Today's Progress
                </Heading>
                <Text size="sm" variant="muted">
                    4/6 tasks
                </Text>
            </div>

            <div className="space-y-2">
                {[
                    { label: 'Morning routine', status: 'done' as const },
                    { label: 'Kitchen cleaning', status: 'done' as const },
                    { label: 'Bathroom cleaning', status: 'done' as const },
                    { label: 'Laundry', status: 'in-progress' as const },
                    { label: 'Vacuum living room', status: 'todo' as const },
                    { label: 'Take out trash', status: 'todo' as const },
                ].map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 rounded-lg bg-stone-200 p-3 dark:bg-stone-800"
                    >
                        <TaskStatus status={item.status} size="sm" />
                        <Text
                            size="sm"
                            className={
                                item.status === 'done'
                                    ? 'text-stone-600 dark:text-stone-500'
                                    : 'text-stone-950 dark:text-stone-100'
                            }
                        >
                            {item.label}
                        </Text>
                    </div>
                ))}
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const KanbanBoard: Story = {
    render: () => (
        <div className="grid grid-cols-3 gap-4">
            {[
                { title: 'To Do', status: 'todo' as const, count: 5 },
                {
                    title: 'In Progress',
                    status: 'in-progress' as const,
                    count: 2,
                },
                { title: 'Done', status: 'done' as const, count: 8 },
            ].map((column) => (
                <div
                    key={column.title}
                    className="rounded-xl bg-stone-100 p-4 dark:bg-stone-900"
                >
                    <div className="mb-3 flex items-center gap-2">
                        <TaskStatus status={column.status} size="sm" />
                        <Heading
                            level={4}
                            className="text-stone-950 dark:text-stone-100"
                        >
                            {column.title}
                        </Heading>
                        <div className="ml-auto rounded-full bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-400">
                            {column.count}
                        </div>
                    </div>

                    <div className="space-y-2">
                        {Array.from({ length: Math.min(column.count, 3) }).map(
                            (_, i) => (
                                <div
                                    key={i}
                                    className="rounded-lg bg-stone-200 p-3 dark:bg-stone-800"
                                >
                                    <Text
                                        size="sm"
                                        className="text-stone-950 dark:text-stone-100"
                                    >
                                        Task {i + 1}
                                    </Text>
                                </div>
                            ),
                        )}
                        {column.count > 3 && (
                            <Text
                                size="xs"
                                variant="muted"
                                className="text-center"
                            >
                                +{column.count - 3} more
                            </Text>
                        )}
                    </div>
                </div>
            ))}
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const CompactView: Story = {
    render: () => (
        <div className="w-[300px] space-y-2">
            <Heading
                level={4}
                className="mb-3 text-stone-950 dark:text-stone-100"
            >
                Quick Status
            </Heading>
            {[
                { label: 'Kitchen', status: 'done' as const },
                { label: 'Bathroom', status: 'in-progress' as const },
                { label: 'Bedroom', status: 'todo' as const },
                { label: 'Living Room', status: 'todo' as const },
            ].map((item, index) => (
                <div
                    key={index}
                    className="flex items-center justify-between rounded-lg bg-stone-100 px-3 py-2 dark:bg-stone-900"
                >
                    <Text
                        size="sm"
                        className="text-stone-950 dark:text-stone-100"
                    >
                        {item.label}
                    </Text>
                    <TaskStatus status={item.status} size="xs" />
                </div>
            ))}
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

// ============================================================================
// Accessibility
// ============================================================================

export const WithCustomLabels: Story = {
    render: () => (
        <div className="space-y-4">
            <Text size="sm" variant="muted" className="mb-2">
                Hover over indicators to see ARIA labels (view in browser):
            </Text>
            <div className="flex items-center gap-4">
                <TaskStatus status="todo" label="Pending review" />
                <TaskStatus status="in-progress" label="Under development" />
                <TaskStatus status="done" label="Completed and verified" />
            </div>
        </div>
    ),
};

// ============================================================================
// Edge Cases
// ============================================================================

export const VeryLargeSizes: Story = {
    render: () => (
        <div className="flex items-center gap-8">
            {(['todo', 'in-progress', 'done'] as const).map((status) => (
                <div key={status} className="flex flex-col items-center gap-3">
                    <TaskStatus status={status} size="xl" />
                    <Text size="sm" variant="muted" className="capitalize">
                        {status.replace('-', ' ')}
                    </Text>
                </div>
            ))}
        </div>
    ),
};

export const VerySmallSizes: Story = {
    render: () => (
        <div className="space-y-3">
            <Text size="sm" variant="muted">
                Useful for dense layouts or badges:
            </Text>
            <div className="flex flex-wrap gap-2">
                {Array.from({ length: 10 }).map((_, i) => {
                    const status = ['todo', 'in-progress', 'done'][i % 3] as
                        | 'todo'
                        | 'in-progress'
                        | 'done';
                    return (
                        <div
                            key={i}
                            className="flex items-center gap-1.5 rounded-full bg-stone-100 px-2 py-1 dark:bg-stone-900"
                        >
                            <TaskStatus status={status} size="xs" />
                            <Text size="xs">Task {i + 1}</Text>
                        </div>
                    );
                })}
            </div>
        </div>
    ),
};
