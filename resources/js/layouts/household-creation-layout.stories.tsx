import type { Meta, StoryObj } from '@storybook/react-vite';
import HouseholdCreationLayout from './household-creation-layout';

/**
 * HouseholdCreationLayout - Clean Layout for Household Setup
 *
 * Distraction-free layout for multi-step household creation flows.
 * Inspired by the onboarding/registration design.
 *
 * ## Key Features
 * - 🎯 Focused, centered content
 * - 🏡 Logo in header
 * - ← Back button navigation
 * - 📊 Optional progress indicator
 * - 📱 Responsive design
 * - 🌙 Dark theme
 *
 * ## Use Cases
 * - Creating new households
 * - Household setup wizard
 * - Multi-step configuration flows
 */
const meta: Meta<typeof HouseholdCreationLayout> = {
    title: 'Layouts/HouseholdCreationLayout',
    component: HouseholdCreationLayout,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Clean, focused layout for household creation and setup flows. No navigation, just content.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    args: {
        title: 'Create a new household',
        description:
            "Give your household a name and we'll help you get started",
        children: (
            <div className="rounded-lg border border-stone-800 bg-stone-900 p-8 text-center">
                <p className="text-stone-400">Your form content goes here</p>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Basic layout with title, description, and back button',
            },
        },
    },
};

export const WithProgress: Story = {
    args: {
        title: 'Set up your cleaning schedule',
        description: 'Choose how often you want to clean each room',
        progress: 'Step 2 of 3',
        children: (
            <div className="space-y-4">
                <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                    <p className="text-stone-400">Room selection interface</p>
                </div>
                <div className="flex justify-between">
                    <button className="rounded-lg border border-stone-700 px-6 py-3 text-stone-300">
                        Previous
                    </button>
                    <button className="rounded-lg bg-terracotta-500 px-6 py-3 text-stone-950">
                        Next
                    </button>
                </div>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Multi-step flow with progress indicator',
            },
        },
    },
};

export const NoBackButton: Story = {
    args: {
        title: 'Final step',
        description: 'Review and confirm your household setup',
        showBack: false,
        children: (
            <div className="space-y-6">
                <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                    <h3 className="mb-4 text-lg font-semibold text-white">
                        Summary
                    </h3>
                    <div className="space-y-2 text-sm text-stone-400">
                        <p>Household: My Home</p>
                        <p>Type: Family</p>
                        <p>Members: 4</p>
                    </div>
                </div>
                <button className="w-full rounded-lg bg-terracotta-500 px-6 py-3 font-semibold text-stone-950">
                    Complete Setup
                </button>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Final step without back button',
            },
        },
    },
};

export const FormExample: Story = {
    args: {
        title: 'What describes your household?',
        description: 'This helps us create a personalized cleaning plan',
        progress: 'Step 1 of 5',
        children: (
            <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    {[
                        { icon: '👤', label: 'Single' },
                        { icon: '👫', label: 'Couple' },
                        { icon: '👨‍👩‍👧‍👦', label: 'Family' },
                        { icon: '👥', label: 'Roommates' },
                    ].map((option) => (
                        <button
                            key={option.label}
                            className="flex flex-col items-center gap-3 rounded-lg border border-stone-800 bg-stone-900 p-6 transition-colors hover:border-terracotta-500 hover:bg-stone-800"
                        >
                            <div className="text-4xl">{option.icon}</div>
                            <span className="font-medium text-white">
                                {option.label}
                            </span>
                        </button>
                    ))}
                </div>
                <button className="w-full rounded-lg bg-terracotta-500 px-6 py-3 font-semibold text-stone-950">
                    Continue
                </button>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Example of household type selection',
            },
        },
    },
};

export const LongContent: Story = {
    args: {
        title: 'Invite household members',
        description: 'Add people who share this household with you',
        progress: 'Step 3 of 3',
        children: (
            <div className="space-y-6">
                <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-stone-100">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="member@example.com"
                                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-4 py-3 text-stone-100"
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-stone-100">
                                Role
                            </label>
                            <select className="w-full rounded-lg border border-stone-700 bg-stone-800 px-4 py-3 text-stone-100">
                                <option>Admin</option>
                                <option>Member</option>
                            </select>
                        </div>
                        <button className="w-full rounded-lg border border-stone-700 px-4 py-3 text-stone-300 hover:bg-stone-800">
                            + Add Another Member
                        </button>
                    </div>
                </div>

                <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                    <h3 className="mb-4 text-lg font-semibold text-white">
                        Invited Members
                    </h3>
                    <div className="space-y-3">
                        {['john@example.com', 'jane@example.com'].map(
                            (email) => (
                                <div
                                    key={email}
                                    className="flex items-center justify-between rounded-lg bg-stone-800 p-3"
                                >
                                    <span className="text-sm text-stone-300">
                                        {email}
                                    </span>
                                    <button className="text-xs text-red-400 hover:text-red-300">
                                        Remove
                                    </button>
                                </div>
                            ),
                        )}
                    </div>
                </div>

                <div className="flex justify-between">
                    <button className="rounded-lg border border-stone-700 px-6 py-3 text-stone-300">
                        Skip
                    </button>
                    <button className="rounded-lg bg-terracotta-500 px-6 py-3 text-stone-950">
                        Finish Setup
                    </button>
                </div>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Example with longer, more complex content',
            },
        },
    },
};
