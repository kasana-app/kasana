import type { Meta, StoryObj } from '@storybook/react-vite';
import { TaskCard, type Task } from './TaskCard';

/**
 * TaskCard - The Primary Task Interaction Component
 *
 * The cornerstone organism of Kasana that brings together TaskCheckbox, TaskContent,
 * and TaskMeta into a complete, interactive task card experience with smart
 * device-aware interactions.
 *
 * ## Key Features
 * - ✅ Interactive completion toggle (click checkbox)
 * - 👆 Smart swipe gestures (touch devices only)
 * - 🖥️ Desktop-friendly (click only, no awkward dragging)
 * - 🔴 Overdue state with pulsing indicator
 * - 📅 Due date badge
 * - 🎨 Smooth animations and transitions
 * - 🌙 Theme-aware styling (light/dark)
 *
 * ## Interaction Modes
 *
 * ### Desktop (Mouse/Trackpad)
 * - **Complete:** Click checkbox
 * - **Delete:** (handled by parent component, e.g., context menu or delete button in list)
 * - **Swipe:** Disabled by default (no awkward dragging with mouse)
 *
 * ### Touch Devices (Phone/Tablet)
 * - **Complete:** Click checkbox OR swipe right (>100px)
 * - **Delete:** Swipe left (>100px)
 * - **Swipe hints:** Show arrows during drag (← Delete, Complete →)
 *
 * ### Storybook Testing
 * - Use `forceEnableSwipe={true}` to test swipe gestures on desktop
 * - Default stories show desktop behavior (click only)
 *
 * ## Visual States
 * 1. **Default** - White/Stone-800 background, subtle border (light mode)
 * 2. **Completed** - 60% opacity, line-through text, sage checkbox
 * 3. **Overdue** - Gradient background, 3px terracotta-500 left border, pulsing dot
 * 4. **Due Today** - 3px terracotta-400 left border
 *
 * ## Layout Structure
 * ```
 * ┌─[Overdue Dot]──────────────────────────────────┐
 * │  [Checkbox]  [Title                  ] [Today] │
 * │              [🍳 Kitchen · 10 min            ] │
 * └────────────────────────────────────────────────┘
 * ```
 *
 * Based on: specs/plans/prototypes/kasana-prototype.jsx lines 69-155
 */
const meta: Meta<typeof TaskCard> = {
    title: 'Organisms/TaskCard',
    component: TaskCard,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'The primary task interaction component that combines all task-related molecules. Features swipe gestures, completion states, and overdue indicators.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        task: {
            description: 'Task data object',
            control: 'object',
        },
        onComplete: {
            description: 'Callback when task is completed',
            action: 'completed',
        },
        onDelete: {
            description: 'Callback when task is deleted',
            action: 'deleted',
        },
        enableSwipe: {
            description: 'Enable swipe gestures on touch devices',
            control: 'boolean',
        },
        forceEnableSwipe: {
            description:
                'Force enable swipe on desktop (for Storybook testing)',
            control: 'boolean',
        },
        showDueBadge: {
            description: 'Show due date badge',
            control: 'boolean',
        },
        className: {
            description: 'Additional CSS classes',
            control: 'text',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample tasks for stories
const basicTask: Task = {
    id: '1',
    title: 'Clean kitchen counters',
    room: 'kitchen',
    duration: '10 min',
};

const taskWithDescription: Task = {
    id: '2',
    title: 'Deep clean bathroom',
    description: 'Scrub tiles, clean mirrors, organize under sink',
    room: 'bathroom',
    duration: '30 min',
};

const completedTask: Task = {
    id: '3',
    title: 'Make bed',
    room: 'bedroom',
    duration: '5 min',
    completed: true,
};

const todayTask: Task = {
    id: '4',
    title: 'Water plants',
    room: 'living-room',
    duration: '5 min',
    due: 'Today',
};

const tomorrowTask: Task = {
    id: '5',
    title: 'Vacuum living room',
    room: 'living-room',
    duration: '15 min',
    due: 'Tomorrow',
};

const overdueTask: Task = {
    id: '6',
    title: 'Clean fridge',
    room: 'kitchen',
    duration: '20 min',
    due: 'Overdue',
};

const longTitleTask: Task = {
    id: '7',
    title: 'Deep clean and organize the entire kitchen including cabinets, drawers, and pantry',
    description:
        "This is a very long task description that should truncate properly. Make sure to check all the corners and hidden spaces. Don't forget the top of the fridge!",
    room: 'kitchen',
    duration: '2 hours',
    due: 'Today',
};

const minimalTask: Task = {
    id: '8',
    title: 'Quick tidy',
    room: 'general',
};

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    args: {
        task: basicTask,
    },
};

export const WithDescription: Story = {
    args: {
        task: taskWithDescription,
    },
};

export const Completed: Story = {
    args: {
        task: completedTask,
    },
};

export const CompletedWithDescription: Story = {
    args: {
        task: {
            ...taskWithDescription,
            completed: true,
        },
    },
};

// ============================================================================
// DUE STATES
// ============================================================================

export const DueToday: Story = {
    args: {
        task: todayTask,
    },
    parameters: {
        docs: {
            description: {
                story: 'Task due today shows terracotta-400 left border and "Today" badge',
            },
        },
    },
};

export const DueTomorrow: Story = {
    args: {
        task: tomorrowTask,
    },
    parameters: {
        docs: {
            description: {
                story: 'Task due tomorrow shows neutral badge',
            },
        },
    },
};

export const Overdue: Story = {
    args: {
        task: overdueTask,
    },
    parameters: {
        docs: {
            description: {
                story: 'Overdue task shows pulsing dot, terracotta-500 left border, and gradient background',
            },
        },
    },
};

export const OverdueCompleted: Story = {
    args: {
        task: {
            ...overdueTask,
            completed: true,
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Completed overdue task hides pulsing indicator and border',
            },
        },
    },
};

export const NoDueDate: Story = {
    args: {
        task: basicTask,
    },
    parameters: {
        docs: {
            description: {
                story: 'Task without due date shows no badge',
            },
        },
    },
};

// ============================================================================
// INTERACTIVE STATES
// ============================================================================

export const Swipeable: Story = {
    args: {
        task: todayTask,
        forceEnableSwipe: true, // Force enable for Storybook desktop testing
    },
    parameters: {
        docs: {
            description: {
                story: '**Try swiping!** Drag the card right (more than 100px) to complete, drag left (more than 100px) to delete. Note: Swipe is normally only enabled on touch devices, but forceEnableSwipe is true here for desktop testing.',
            },
        },
    },
};

export const DesktopMode: Story = {
    args: {
        task: todayTask,
        enableSwipe: true, // Will auto-detect and disable on desktop
        forceEnableSwipe: false, // Default behavior
    },
    parameters: {
        docs: {
            description: {
                story: 'Default desktop behavior - swipe is automatically disabled on non-touch devices. Click checkbox to complete. This is how it will work in production on desktop.',
            },
        },
    },
};

export const TouchDeviceMode: Story = {
    args: {
        task: todayTask,
        forceEnableSwipe: true, // Simulates touch device
    },
    parameters: {
        docs: {
            description: {
                story: 'Touch device mode - swipe gestures enabled. On real touch devices, swipe works automatically. Here we force it on for desktop testing.',
            },
        },
    },
};

// ============================================================================
// CONTENT VARIATIONS
// ============================================================================

export const LongTitle: Story = {
    args: {
        task: longTitleTask,
    },
    parameters: {
        docs: {
            description: {
                story: 'Long titles and descriptions truncate properly with ellipsis',
            },
        },
    },
};

export const MinimalContent: Story = {
    args: {
        task: minimalTask,
    },
    parameters: {
        docs: {
            description: {
                story: 'Task with minimal content - only title and room',
            },
        },
    },
};

export const NoMetadata: Story = {
    args: {
        task: {
            id: '9',
            title: 'Simple task',
            room: 'general',
            duration: undefined,
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Task without duration shows only room icon',
            },
        },
    },
};

export const HideDueBadge: Story = {
    args: {
        task: todayTask,
        showDueBadge: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Due badge can be hidden via showDueBadge prop',
            },
        },
    },
};

// ============================================================================
// ROOM VARIATIONS
// ============================================================================

export const KitchenTask: Story = {
    args: {
        task: {
            id: '10',
            title: 'Wash dishes',
            room: 'kitchen',
            duration: '15 min',
            due: 'Today',
        },
    },
};

export const BathroomTask: Story = {
    args: {
        task: {
            id: '11',
            title: 'Clean shower',
            room: 'bathroom',
            duration: '20 min',
        },
    },
};

export const BedroomTask: Story = {
    args: {
        task: {
            id: '12',
            title: 'Change bedsheets',
            room: 'bedroom',
            duration: '15 min',
            due: 'Tomorrow',
        },
    },
};

export const LaundryTask: Story = {
    args: {
        task: {
            id: '13',
            title: 'Fold laundry',
            room: 'laundry',
            duration: '10 min',
        },
    },
};

export const OutdoorTask: Story = {
    args: {
        task: {
            id: '14',
            title: 'Sweep patio',
            room: 'outdoor',
            duration: '15 min',
        },
    },
};

export const PetTask: Story = {
    args: {
        task: {
            id: '15',
            title: 'Clean litter box',
            room: 'pet',
            duration: '5 min',
            due: 'Today',
        },
    },
};

// ============================================================================
// REALISTIC SCENARIOS
// ============================================================================

export const KitchenTasksList: Story = {
    render: () => (
        <div className="space-y-0">
            <TaskCard
                task={{
                    id: '20',
                    title: 'Wipe down counters',
                    room: 'kitchen',
                    duration: '10 min',
                    due: 'Today',
                }}
            />
            <TaskCard
                task={{
                    id: '21',
                    title: 'Empty dishwasher',
                    room: 'kitchen',
                    duration: '5 min',
                    due: 'Today',
                    completed: true,
                }}
            />
            <TaskCard
                task={{
                    id: '22',
                    title: 'Clean stovetop',
                    room: 'kitchen',
                    duration: '15 min',
                    due: 'Overdue',
                }}
            />
            <TaskCard
                task={{
                    id: '23',
                    title: 'Organize pantry',
                    room: 'kitchen',
                    duration: '30 min',
                }}
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A realistic list of kitchen tasks showing different states',
            },
        },
    },
};

export const MixedDueDates: Story = {
    render: () => (
        <div className="space-y-0">
            <TaskCard
                task={{
                    id: '30',
                    title: 'Clean bathroom sink',
                    room: 'bathroom',
                    duration: '10 min',
                    due: 'Overdue',
                }}
            />
            <TaskCard
                task={{
                    id: '31',
                    title: 'Vacuum bedroom',
                    room: 'bedroom',
                    duration: '15 min',
                    due: 'Today',
                }}
            />
            <TaskCard
                task={{
                    id: '32',
                    title: 'Water plants',
                    room: 'living-room',
                    duration: '5 min',
                    due: 'Tomorrow',
                }}
            />
            <TaskCard
                task={{
                    id: '33',
                    title: 'Organize closet',
                    room: 'bedroom',
                    duration: '45 min',
                }}
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tasks with mixed due dates showing urgency hierarchy',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const VeryLongDuration: Story = {
    args: {
        task: {
            id: '40',
            title: 'Deep clean entire house',
            room: 'general',
            duration: '4 hours 30 minutes',
            due: 'Tomorrow',
        },
    },
};

export const NoRoomNoDuration: Story = {
    args: {
        task: {
            id: '41',
            title: 'Generic task',
            room: 'general',
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Task without room or duration hides metadata section',
            },
        },
    },
};

export const CompletedOverdueTask: Story = {
    args: {
        task: {
            id: '42',
            title: 'This was overdue but now done',
            room: 'kitchen',
            duration: '20 min',
            due: 'Overdue',
            completed: true,
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Completed overdue task maintains due badge but removes warning indicators',
            },
        },
    },
};

export const MultilineDescription: Story = {
    args: {
        task: {
            id: '43',
            title: 'Weekly deep clean',
            description:
                "Line 1: Start with kitchen\nLine 2: Then bathrooms\nLine 3: Finish with bedrooms\nLine 4: Don't forget closets",
            room: 'general',
            duration: '3 hours',
            due: 'Today',
        },
    },
};

// ============================================================================
// INTERACTION PATTERNS
// ============================================================================

export const SwipeInteractionDemo: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h3 className="mb-2 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Desktop vs Touch Behavior
                </h3>
                <ul className="mb-4 list-inside list-disc space-y-1 text-sm text-stone-600 dark:text-stone-400">
                    <li>
                        <strong>Desktop:</strong> Click checkbox to complete.
                        Swipe disabled (drag won't work on these cards)
                    </li>
                    <li>
                        <strong>Touch devices:</strong> Swipe right to complete,
                        swipe left to delete
                    </li>
                    <li>
                        <strong>Both:</strong> Click checkbox always works
                    </li>
                </ul>
            </div>

            <div className="space-y-0">
                <TaskCard
                    task={{
                        id: '50',
                        title: 'Desktop: Click checkbox only',
                        room: 'kitchen',
                        duration: '10 min',
                    }}
                    forceEnableSwipe={false}
                />
                <TaskCard
                    task={{
                        id: '51',
                        title: 'Touch: Swipe or click checkbox',
                        room: 'bathroom',
                        duration: '15 min',
                        due: 'Today',
                    }}
                    forceEnableSwipe={false}
                />
                <TaskCard
                    task={{
                        id: '52',
                        title: 'Testing: Force swipe enabled (drag me!)',
                        room: 'bedroom',
                        duration: '5 min',
                    }}
                    forceEnableSwipe={true}
                />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Demonstrates the difference between desktop (click only) and touch device (swipe enabled) interactions. The last card has forceEnableSwipe=true so you can test dragging on desktop.',
            },
        },
    },
};

export const WithCustomClassName: Story = {
    args: {
        task: basicTask,
        className: 'shadow-lg ring-2 ring-sage-400',
    },
    parameters: {
        docs: {
            description: {
                story: 'Custom className can be applied for additional styling',
            },
        },
    },
};
