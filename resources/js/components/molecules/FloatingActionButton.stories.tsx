import type { Meta, StoryObj } from '@storybook/react-vite';
import { Camera, Edit, Heart } from 'lucide-react';
import { useState } from 'react';
import { Icon } from '../atoms/Icon';
import { FloatingActionButton } from './FloatingActionButton';

/**
 * FloatingActionButton (FAB) - Quick Action Button
 *
 * Circular floating button for primary mobile actions.
 * Positioned above bottom navigation for easy thumb access.
 *
 * ## Key Features
 * - 📱 Mobile-only (hidden on desktop ≥1024px)
 * - 🎯 56x56px circular button
 * - 🎨 Terracotta with glow effect
 * - ⚡ Spring animation on mount
 * - 👆 Press animation (scale down)
 * - 📍 Fixed bottom-right positioning
 *
 * ## Design Philosophy
 * - **Prominent** - Stands out for primary action
 * - **Accessible** - Easy thumb reach on mobile
 * - **Playful** - Spring animation adds delight
 * - **Consistent** - Matches prototype design
 */
const meta: Meta<typeof FloatingActionButton> = {
    title: 'Molecules/FloatingActionButton',
    component: FloatingActionButton,
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'mobile1',
        },
        docs: {
            description: {
                component:
                    'Floating action button for quick actions on mobile. Hidden on desktop.',
            },
        },
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div className="relative h-screen w-full bg-stone-950 p-6">
                <div className="mb-4 text-white">
                    <h1 className="mb-2 text-2xl font-bold">Page Content</h1>
                    <p className="text-stone-400">
                        Scroll to see FAB fixed at bottom-right
                    </p>
                </div>
                <div className="space-y-4 pb-32">
                    {[...Array(15)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-4">
                            <div className="mb-2 h-4 w-3/4 rounded bg-stone-700"></div>
                            <div className="h-3 w-full rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    args: {
        onClick: () => console.log('FAB clicked'),
        label: 'Add new task',
    },
    parameters: {
        docs: {
            description: {
                story: 'Default FAB with Plus icon',
            },
        },
    },
};

export const WithCustomLabel: Story = {
    args: {
        onClick: () => console.log('Create task'),
        label: 'Create new task',
    },
    parameters: {
        docs: {
            description: {
                story: 'FAB with custom accessibility label',
            },
        },
    },
};

// ============================================================================
// CUSTOM ICONS
// ============================================================================

export const EditIcon: Story = {
    args: {
        onClick: () => console.log('Edit clicked'),
        icon: <Icon icon={Edit} className="h-6 w-6 text-stone-950" />,
        label: 'Edit',
    },
    parameters: {
        docs: {
            description: {
                story: 'FAB with Edit icon',
            },
        },
    },
};

export const HeartIcon: Story = {
    args: {
        onClick: () => console.log('Favorite clicked'),
        icon: <Icon icon={Heart} className="h-6 w-6 text-stone-950" />,
        label: 'Add to favorites',
    },
    parameters: {
        docs: {
            description: {
                story: 'FAB with Heart icon',
            },
        },
    },
};

export const CameraIcon: Story = {
    args: {
        onClick: () => console.log('Camera clicked'),
        icon: <Icon icon={Camera} className="h-6 w-6 text-stone-950" />,
        label: 'Take photo',
    },
    parameters: {
        docs: {
            description: {
                story: 'FAB with Camera icon',
            },
        },
    },
};

// ============================================================================
// POSITION DEMO
// ============================================================================

export const PositionDemo: Story = {
    render: (args) => (
        <div className="relative h-screen w-full bg-stone-950">
            {/* Mock bottom navigation */}
            <div className="fixed right-0 bottom-0 left-0 flex items-center justify-around border-t border-stone-800 bg-stone-900 py-3">
                <div className="flex flex-col items-center gap-1 px-4">
                    <div className="h-5 w-5 rounded bg-stone-700"></div>
                    <div className="h-2 w-12 rounded bg-stone-700"></div>
                </div>
                <div className="flex flex-col items-center gap-1 px-4">
                    <div className="h-5 w-5 rounded bg-stone-700"></div>
                    <div className="h-2 w-12 rounded bg-stone-700"></div>
                </div>
                <div className="flex flex-col items-center gap-1 px-4">
                    <div className="h-5 w-5 rounded bg-stone-700"></div>
                    <div className="h-2 w-12 rounded bg-stone-700"></div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 pb-32">
                <h1 className="mb-4 text-2xl font-bold text-white">
                    FAB Position Demo
                </h1>
                <p className="mb-4 text-stone-400">
                    FAB positioned above bottom navigation at bottom-24 (96px
                    from bottom)
                </p>
                <div className="space-y-4">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-4">
                            <div className="mb-2 h-4 w-3/4 rounded bg-stone-700"></div>
                            <div className="h-3 w-full rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>

            <FloatingActionButton {...args} />
        </div>
    ),
    args: {
        onClick: () => console.log('FAB clicked'),
        label: 'Add',
    },
    parameters: {
        docs: {
            description: {
                story: 'FAB positioned above bottom navigation bar',
            },
        },
    },
};

// ============================================================================
// ANIMATION DEMO
// ============================================================================

export const AnimationDemo: Story = {
    render: () => {
        const [show, setShow] = useState(true);

        return (
            <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-stone-950">
                <button
                    onClick={() => setShow(!show)}
                    className="rounded-lg bg-stone-800 px-4 py-2 text-white"
                >
                    {show ? 'Hide' : 'Show'} FAB
                </button>
                <p className="text-stone-400">Toggle to see spring animation</p>
                {show && (
                    <FloatingActionButton
                        onClick={() => console.log('Clicked')}
                        label="Add"
                    />
                )}
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toggle FAB to see spring mount animation',
            },
        },
    },
};
