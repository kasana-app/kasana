import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';
import { ProgressBar } from './ProgressBar';

const meta = {
    title: 'Molecules/Progress/ProgressBar',
    component: ProgressBar,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Step-based progress indicator for onboarding and multi-step flows. Shows progress as segmented bars that fill from left to right.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default progress bar (step 2 of 5)
 */
export const Default: Story = {
    args: {
        current: 2,
        total: 5,
    },
};

/**
 * All step variations
 */
export const AllSteps: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-96 space-y-6">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Step 1 of 5
                </Text>
                <ProgressBar current={1} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Step 2 of 5
                </Text>
                <ProgressBar current={2} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Step 3 of 5
                </Text>
                <ProgressBar current={3} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Step 4 of 5
                </Text>
                <ProgressBar current={4} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Step 5 of 5 (Complete!)
                </Text>
                <ProgressBar current={5} total={5} />
            </div>
        </div>
    ),
};

/**
 * Different sizes
 */
export const Sizes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-96 space-y-6">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Small
                </Text>
                <ProgressBar current={3} total={5} size="sm" />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Medium (Default)
                </Text>
                <ProgressBar current={3} total={5} size="md" />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Large
                </Text>
                <ProgressBar current={3} total={5} size="lg" />
            </div>
        </div>
    ),
};

/**
 * Different step counts
 */
export const DifferentStepCounts: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-96 space-y-6">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    3 Steps (step 2)
                </Text>
                <ProgressBar current={2} total={3} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    4 Steps (step 2)
                </Text>
                <ProgressBar current={2} total={4} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    5 Steps (step 3)
                </Text>
                <ProgressBar current={3} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    7 Steps (step 4)
                </Text>
                <ProgressBar current={4} total={7} />
            </div>
        </div>
    ),
};

/**
 * In onboarding context
 */
export const OnboardingExample: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-full max-w-md rounded-xl border border-border bg-background p-6">
            <ProgressBar current={2} total={5} className="mb-6" />

            <Heading level={2} className="mb-2">
                Tell us about your household
            </Heading>
            <Text size="sm" variant="muted" className="mb-6">
                This helps us personalize your experience
            </Text>

            {/* Mock form content */}
            <div className="space-y-4">
                <div className="rounded-lg border border-border p-4">
                    <Text size="sm">Form content goes here...</Text>
                </div>
            </div>

            {/* Navigation */}
            <div className="mt-6 flex gap-3">
                <button className="flex-1 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-accent">
                    Back
                </button>
                <button className="flex-1 rounded-lg bg-terracotta-500 px-4 py-2 text-sm font-medium text-white hover:bg-terracotta-600">
                    Continue
                </button>
            </div>
        </div>
    ),
};

/**
 * Custom colors
 */
export const CustomColors: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-96 space-y-6">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Default (Terracotta)
                </Text>
                <ProgressBar current={3} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Sage (Secondary)
                </Text>
                <ProgressBar
                    current={3}
                    total={5}
                    completedColor="bg-sage-400"
                />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Success (Emerald)
                </Text>
                <ProgressBar
                    current={3}
                    total={5}
                    completedColor="bg-emerald-500"
                />
            </div>
        </div>
    ),
};

/**
 * Edge cases
 */
export const EdgeCases: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-96 space-y-6">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Not started (0 of 5)
                </Text>
                <ProgressBar current={0} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Complete (5 of 5)
                </Text>
                <ProgressBar current={5} total={5} />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    Single step (1 of 1)
                </Text>
                <ProgressBar current={1} total={1} />
            </div>
        </div>
    ),
};
