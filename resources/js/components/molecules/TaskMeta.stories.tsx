import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../atoms/Heading';
import { TaskCheckbox } from '../atoms/TaskCheckbox';
import { TaskMeta } from './TaskMeta';

/**
 * TaskMeta displays task metadata in a compact format combining room icon, name, and duration.
 *
 * ## Usage
 *
 * Use TaskMeta to show contextual information about tasks:
 * - Room location (Kitchen, Bathroom, Bedroom, etc.)
 * - Estimated duration (5 min, 10 min, 15 min, etc.)
 * - Compact mode for space-constrained layouts
 *
 * ### Design Principles
 * - **Compact**: All metadata in one line
 * - **Scannable**: Icon + text + duration with clear separators
 * - **Flexible**: Works with or without duration
 * - **Responsive**: Size variants for different contexts
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 139-143
 */
const meta: Meta<typeof TaskMeta> = {
    title: 'Molecules/Task/TaskMeta',
    component: TaskMeta,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Displays task metadata in compact format: "🍳 Kitchen · 10 min"',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        room: {
            control: 'select',
            options: [
                'kitchen',
                'bathroom',
                'bedroom',
                'living-room',
                'laundry',
                'general',
                'outdoor',
                'pet',
                'balcony',
            ],
            description: 'Room type for the task',
        },
        duration: {
            control: 'text',
            description: 'Task duration (e.g., "10 min", "15 min")',
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'base'],
            description: 'Size variant for text',
        },
        compact: {
            control: 'boolean',
            description: 'Show only icon and duration (no room label)',
        },
    },
};

export default meta;
type Story = StoryObj<typeof TaskMeta>;

// ============================================================================
// Basic Examples
// ============================================================================

export const Default: Story = {
    args: {
        room: 'kitchen',
        duration: '10 min',
        size: 'sm',
    },
};

export const WithoutDuration: Story = {
    args: {
        room: 'bathroom',
        size: 'sm',
    },
};

export const CompactMode: Story = {
    args: {
        room: 'bedroom',
        duration: '15 min',
        size: 'sm',
        compact: true,
    },
};

// ============================================================================
// All Room Types
// ============================================================================

export const AllRoomTypes: Story = {
    render: () => (
        <div className="space-y-3">
            <TaskMeta room="kitchen" duration="10 min" />
            <TaskMeta room="bathroom" duration="5 min" />
            <TaskMeta room="bedroom" duration="15 min" />
            <TaskMeta room="living-room" duration="20 min" />
            <TaskMeta room="laundry" duration="30 min" />
            <TaskMeta room="general" duration="10 min" />
            <TaskMeta room="outdoor" duration="25 min" />
            <TaskMeta room="pet" duration="10 min" />
            <TaskMeta room="balcony" duration="15 min" />
        </div>
    ),
};

// ============================================================================
// Size Variants
// ============================================================================

export const AllSizes: Story = {
    render: () => (
        <div className="space-y-4">
            <div>
                <p className="mb-2 font-mono text-xs text-stone-600 dark:text-stone-400">
                    Extra Small (xs)
                </p>
                <TaskMeta room="kitchen" duration="10 min" size="xs" />
            </div>
            <div>
                <p className="mb-2 font-mono text-xs text-stone-600 dark:text-stone-400">
                    Small (sm) - Default
                </p>
                <TaskMeta room="kitchen" duration="10 min" size="sm" />
            </div>
            <div>
                <p className="mb-2 font-mono text-xs text-stone-600 dark:text-stone-400">
                    Base
                </p>
                <TaskMeta room="kitchen" duration="10 min" size="base" />
            </div>
        </div>
    ),
};

// ============================================================================
// Real-World Examples
// ============================================================================

export const InTaskCard: Story = {
    render: () => (
        <div className="w-[400px] space-y-3">
            {[
                {
                    title: 'Clean kitchen counters',
                    room: 'kitchen' as const,
                    duration: '10 min',
                },
                {
                    title: 'Scrub bathroom sink',
                    room: 'bathroom' as const,
                    duration: '5 min',
                },
                {
                    title: 'Make bed and organize',
                    room: 'bedroom' as const,
                    duration: '15 min',
                },
                {
                    title: 'Vacuum living room',
                    room: 'living-room' as const,
                    duration: '20 min',
                },
            ].map((task, index) => (
                <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl bg-stone-200 p-4 dark:bg-stone-800"
                >
                    <TaskCheckbox />
                    <div className="min-w-0 flex-1">
                        <Heading
                            level={4}
                            className="mb-1 text-stone-950 dark:text-stone-100"
                        >
                            {task.title}
                        </Heading>
                        <TaskMeta
                            room={task.room}
                            duration={task.duration}
                            size="sm"
                        />
                    </div>
                </div>
            ))}
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const TaskListView: Story = {
    render: () => (
        <div className="w-[500px] rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
            <div className="mb-4">
                <Heading
                    level={2}
                    className="mb-1 text-stone-950 dark:text-stone-100"
                >
                    Today's Tasks
                </Heading>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                    5 tasks remaining
                </p>
            </div>

            <div className="space-y-2">
                {[
                    {
                        name: 'Clean kitchen counters',
                        room: 'kitchen' as const,
                        duration: '10 min',
                        completed: false,
                    },
                    {
                        name: 'Take out trash',
                        room: 'kitchen' as const,
                        duration: '5 min',
                        completed: true,
                    },
                    {
                        name: 'Vacuum living room',
                        room: 'living-room' as const,
                        duration: '15 min',
                        completed: false,
                    },
                    {
                        name: 'Clean bathroom sink',
                        room: 'bathroom' as const,
                        duration: '5 min',
                        completed: false,
                    },
                    {
                        name: 'Water plants',
                        room: 'balcony' as const,
                        duration: '10 min',
                        completed: false,
                    },
                ].map((task, index) => (
                    <div
                        key={index}
                        className={`flex items-start gap-3 rounded-xl bg-stone-200 p-3 transition-opacity dark:bg-stone-800 ${
                            task.completed ? 'opacity-60' : 'opacity-100'
                        }`}
                    >
                        <TaskCheckbox checked={task.completed} />
                        <div className="min-w-0 flex-1">
                            <p
                                className={`mb-1 font-medium ${
                                    task.completed
                                        ? 'text-stone-600 line-through dark:text-stone-500'
                                        : 'text-stone-950 dark:text-stone-100'
                                }`}
                            >
                                {task.name}
                            </p>
                            <TaskMeta
                                room={task.room}
                                duration={task.duration}
                                size="sm"
                            />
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

export const CompactTaskList: Story = {
    render: () => (
        <div className="w-[350px] rounded-xl bg-stone-100 p-4 dark:bg-stone-900">
            <Heading
                level={3}
                className="mb-3 text-stone-950 dark:text-stone-100"
            >
                Quick View
            </Heading>
            <div className="space-y-2">
                {[
                    {
                        name: 'Kitchen',
                        room: 'kitchen' as const,
                        duration: '10 min',
                    },
                    {
                        name: 'Bathroom',
                        room: 'bathroom' as const,
                        duration: '5 min',
                    },
                    {
                        name: 'Bedroom',
                        room: 'bedroom' as const,
                        duration: '15 min',
                    },
                ].map((task, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between rounded-lg bg-stone-200 p-2 dark:bg-stone-800"
                    >
                        <span className="text-sm font-medium text-stone-950 dark:text-stone-100">
                            {task.name}
                        </span>
                        <TaskMeta
                            room={task.room}
                            duration={task.duration}
                            size="xs"
                            compact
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
// Edge Cases
// ============================================================================

export const LongDuration: Story = {
    args: {
        room: 'laundry',
        duration: '45 min',
        size: 'sm',
    },
};

export const ShortDuration: Story = {
    args: {
        room: 'general',
        duration: '2 min',
        size: 'sm',
    },
};

export const WithoutIcon: Story = {
    render: () => (
        <div className="space-y-3">
            <p className="text-sm text-stone-600 dark:text-stone-400">
                TaskMeta without room icon (compact + no duration):
            </p>
            <TaskMeta room="kitchen" compact />
        </div>
    ),
};
