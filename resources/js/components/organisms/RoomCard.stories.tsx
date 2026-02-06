import type { Meta, StoryObj } from '@storybook/react-vite';
import { RoomCard } from './RoomCard';

/**
 * RoomCard - Room Progress Overview
 *
 * Displays a room's cleaning progress at a glance with emoji, name,
 * progress bar, and task completion count.
 *
 * ## Key Features
 * - 🏠 Room emoji icon (from RoomIcon atom)
 * - 📊 Animated progress bar (terracotta → sage when complete)
 * - 🔢 Task completion count (monospace for stability)
 * - ✓ Completion badge when 100%
 * - 🖱️ Optional click handler for navigation
 * - 🎨 Hover effects when interactive
 * - 🌙 Careful dark mode attention - subtle borders
 * - ⚡ Spring animations on mount and hover
 *
 * ## Design Philosophy
 * - **Compact yet informative** - Shows everything needed at a glance
 * - **Progress-focused** - Bar and count emphasize completion status
 * - **Interactive feel** - Hover lift and shadow when clickable
 * - **Celebration** - Checkmark badge appears when room is complete
 *
 * Based on: specs/plans/prototypes/kasana-prototype.jsx lines 158-177
 */
const meta: Meta<typeof RoomCard> = {
    title: 'Organisms/Room/RoomCard',
    component: RoomCard,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Room progress card showing completion status. Used in room grids and dashboards.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        room: {
            description: 'Room type (determines emoji)',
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
        },
        name: {
            description: 'Display name',
            control: 'text',
        },
        completed: {
            description: 'Number of completed tasks',
            control: { type: 'number', min: 0, max: 20 },
        },
        total: {
            description: 'Total number of tasks',
            control: { type: 'number', min: 0, max: 20 },
        },
        onClick: {
            description: 'Click handler (makes card interactive)',
            action: 'clicked',
        },
        className: {
            description: 'Additional CSS classes',
            control: 'text',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    args: {
        room: 'kitchen',
        name: 'Kitchen',
        completed: 3,
        total: 5,
    },
};

export const Interactive: Story = {
    args: {
        room: 'bathroom',
        name: 'Bathroom',
        completed: 2,
        total: 4,
        onClick: () => alert('Navigating to bathroom...'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Interactive card with hover effects - click to see action',
            },
        },
    },
};

export const Complete: Story = {
    args: {
        room: 'bedroom',
        name: 'Bedroom',
        completed: 5,
        total: 5,
    },
    parameters: {
        docs: {
            description: {
                story: 'Completed room - progress bar turns sage, checkmark badge appears',
            },
        },
    },
};

export const Empty: Story = {
    args: {
        room: 'laundry',
        name: 'Laundry',
        completed: 0,
        total: 3,
    },
    parameters: {
        docs: {
            description: {
                story: 'No tasks completed yet - empty progress bar',
            },
        },
    },
};

// ============================================================================
// PROGRESS STATES
// ============================================================================

export const AlmostEmpty: Story = {
    args: {
        room: 'kitchen',
        name: 'Kitchen',
        completed: 1,
        total: 8,
    },
    parameters: {
        docs: {
            description: {
                story: '1/8 tasks - just started',
            },
        },
    },
};

export const Halfway: Story = {
    args: {
        room: 'bathroom',
        name: 'Bathroom',
        completed: 3,
        total: 6,
    },
    parameters: {
        docs: {
            description: {
                story: '3/6 tasks - halfway there',
            },
        },
    },
};

export const AlmostDone: Story = {
    args: {
        room: 'living-room',
        name: 'Living Room',
        completed: 4,
        total: 5,
    },
    parameters: {
        docs: {
            description: {
                story: '4/5 tasks - almost complete',
            },
        },
    },
};

// ============================================================================
// ALL ROOM TYPES
// ============================================================================

export const Kitchen: Story = {
    args: {
        room: 'kitchen',
        name: 'Kitchen',
        completed: 3,
        total: 7,
    },
};

export const Bathroom: Story = {
    args: {
        room: 'bathroom',
        name: 'Bathroom',
        completed: 2,
        total: 4,
    },
};

export const Bedroom: Story = {
    args: {
        room: 'bedroom',
        name: 'Bedroom',
        completed: 4,
        total: 5,
    },
};

export const LivingRoom: Story = {
    args: {
        room: 'living-room',
        name: 'Living Room',
        completed: 1,
        total: 6,
    },
};

export const Laundry: Story = {
    args: {
        room: 'laundry',
        name: 'Laundry',
        completed: 2,
        total: 3,
    },
};

export const General: Story = {
    args: {
        room: 'general',
        name: 'General',
        completed: 5,
        total: 10,
    },
};

export const Outdoor: Story = {
    args: {
        room: 'outdoor',
        name: 'Outdoor',
        completed: 1,
        total: 4,
    },
};

export const Pet: Story = {
    args: {
        room: 'pet',
        name: 'Pet Care',
        completed: 3,
        total: 3,
    },
};

export const Balcony: Story = {
    args: {
        room: 'balcony',
        name: 'Balcony',
        completed: 0,
        total: 2,
    },
};

// ============================================================================
// GRID LAYOUTS
// ============================================================================

export const SimpleGrid: Story = {
    render: () => (
        <div className="grid max-w-4xl grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            <RoomCard
                room="kitchen"
                name="Kitchen"
                completed={5}
                total={7}
                onClick={() => console.log('Kitchen clicked')}
            />
            <RoomCard
                room="bathroom"
                name="Bathroom"
                completed={4}
                total={4}
                onClick={() => console.log('Bathroom clicked')}
            />
            <RoomCard
                room="bedroom"
                name="Bedroom"
                completed={2}
                total={5}
                onClick={() => console.log('Bedroom clicked')}
            />
            <RoomCard
                room="living-room"
                name="Living Room"
                completed={3}
                total={6}
                onClick={() => console.log('Living Room clicked')}
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Responsive grid - 1 col on small mobile, 2 cols from 400px, 3 cols tablet, 4 cols desktop',
            },
        },
    },
};

export const CompleteHousehold: Story = {
    render: () => (
        <div className="w-full max-w-6xl">
            <div className="rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none">
                <h3 className="mb-3 text-base font-semibold text-stone-900 sm:mb-4 sm:text-lg dark:text-stone-100">
                    All Rooms
                </h3>

                <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    <RoomCard
                        room="kitchen"
                        name="Kitchen"
                        completed={7}
                        total={7}
                        onClick={() => console.log('Kitchen')}
                    />
                    <RoomCard
                        room="bathroom"
                        name="Bathroom"
                        completed={4}
                        total={4}
                        onClick={() => console.log('Bathroom')}
                    />
                    <RoomCard
                        room="bedroom"
                        name="Bedroom"
                        completed={3}
                        total={5}
                        onClick={() => console.log('Bedroom')}
                    />
                    <RoomCard
                        room="living-room"
                        name="Living Room"
                        completed={5}
                        total={6}
                        onClick={() => console.log('Living Room')}
                    />
                    <RoomCard
                        room="laundry"
                        name="Laundry"
                        completed={2}
                        total={3}
                        onClick={() => console.log('Laundry')}
                    />
                    <RoomCard
                        room="outdoor"
                        name="Outdoor"
                        completed={1}
                        total={4}
                        onClick={() => console.log('Outdoor')}
                    />
                    <RoomCard
                        room="pet"
                        name="Pet Care"
                        completed={3}
                        total={3}
                        onClick={() => console.log('Pet')}
                    />
                    <RoomCard
                        room="balcony"
                        name="Balcony"
                        completed={0}
                        total={2}
                        onClick={() => console.log('Balcony')}
                    />
                    <RoomCard
                        room="general"
                        name="General"
                        completed={4}
                        total={8}
                        onClick={() => console.log('General')}
                    />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Complete household with all 9 room types - fully responsive from mobile to wide screens',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const NoTasks: Story = {
    args: {
        room: 'general',
        name: 'General',
        completed: 0,
        total: 0,
    },
    parameters: {
        docs: {
            description: {
                story: 'Room with no tasks defined yet - 0/0 tasks',
            },
        },
    },
};

export const ManyTasks: Story = {
    args: {
        room: 'kitchen',
        name: 'Kitchen',
        completed: 12,
        total: 20,
    },
    parameters: {
        docs: {
            description: {
                story: 'Room with many tasks - monospace keeps numbers stable',
            },
        },
    },
};

export const LongName: Story = {
    args: {
        room: 'living-room',
        name: 'Master Living Room & Den',
        completed: 3,
        total: 5,
    },
    parameters: {
        docs: {
            description: {
                story: 'Long room name wraps gracefully',
            },
        },
    },
};

export const CustomWidth: Story = {
    args: {
        room: 'bathroom',
        name: 'Bathroom',
        completed: 2,
        total: 4,
        className: 'w-64',
    },
    parameters: {
        docs: {
            description: {
                story: 'Custom width via className',
            },
        },
    },
};
