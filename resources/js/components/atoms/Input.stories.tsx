import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar, Home, Lock, Mail, Phone, Search, User } from 'lucide-react';
import { useState } from 'react';
import { Input } from './Input';
import { Text } from './Text';
import { Textarea } from './Textarea';

const meta = {
    title: 'Atoms/Input/Text Fields',
    component: Input,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Text input fields with Kasana styling. Includes Input (single-line) and Textarea (multi-line) with error states and size variants.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default input field (no icon)
 */
export const DefaultInput: Story = {
    args: {
        type: 'text',
        placeholder: 'Enter task name...',
    },
};

/**
 * Input with icon - matches Kasana prototype convention
 */
export const InputWithIcon: Story = {
    render: () => (
        <div className="w-80">
            <Input icon={Mail} type="email" placeholder="Email address" />
        </div>
    ),
};

/**
 * Input with value
 */
export const InputWithValue: Story = {
    args: {
        type: 'text',
        defaultValue: 'Clean kitchen counters',
    },
};

/**
 * Input with error state
 */
export const InputWithError: Story = {
    args: {
        type: 'text',
        error: 'Task name is required',
        placeholder: 'Enter task name...',
    },
};

/**
 * Disabled input
 */
export const InputDisabled: Story = {
    args: {
        type: 'text',
        defaultValue: 'Disabled field',
        disabled: true,
    },
};

/**
 * Common input icons - showcases typical Kasana form icons
 */
export const CommonIcons: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-80 space-y-4">
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Email
                </Text>
                <Input icon={Mail} type="email" placeholder="your@email.com" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Password (with toggle)
                </Text>
                <Input
                    icon={Lock}
                    type="password"
                    placeholder="Enter password"
                />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Name
                </Text>
                <Input icon={User} type="text" placeholder="Your name" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Phone
                </Text>
                <Input icon={Phone} type="tel" placeholder="(555) 123-4567" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Search
                </Text>
                <Input
                    icon={Search}
                    type="text"
                    placeholder="Search tasks..."
                />
            </div>
        </div>
    ),
};

/**
 * Password input with toggle - click the eye icon to show/hide password
 */
export const PasswordToggle: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-80 space-y-4">
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Password with Icon
                </Text>
                <Input
                    icon={Lock}
                    type="password"
                    defaultValue="supersecretpassword"
                />
                <Text size="xs" variant="muted" className="mt-2">
                    Click the eye icon to toggle password visibility
                </Text>
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Password without Icon
                </Text>
                <Input type="password" defaultValue="anothersecret" />
            </div>
        </div>
    ),
};

/**
 * Different input types
 */
export const InputTypes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-80 space-y-4">
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Text
                </Text>
                <Input type="text" placeholder="Text input" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Email
                </Text>
                <Input type="email" placeholder="Email input" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Password
                </Text>
                <Input type="password" placeholder="Password input" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Number
                </Text>
                <Input type="number" placeholder="Number input" />
            </div>
            <div>
                <Text size="sm" weight="medium" className="mb-2">
                    Date
                </Text>
                <Input type="date" />
            </div>
        </div>
    ),
};

/**
 * Default textarea
 */
export const DefaultTextarea: Story = {
    render: () => <Textarea placeholder="Task notes..." />,
};

/**
 * Textarea with error
 */
export const TextareaWithError: Story = {
    render: () => (
        <Textarea
            placeholder="Description..."
            error="Description must be at least 10 characters"
        />
    ),
};

/**
 * Textarea with custom rows
 */
export const TextareaCustomRows: Story = {
    render: () => (
        <div className="space-y-4">
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    3 rows (compact)
                </Text>
                <Textarea rows={3} placeholder="Compact textarea..." />
            </div>
            <div>
                <Text size="sm" variant="muted" className="mb-2">
                    6 rows (expanded)
                </Text>
                <Textarea rows={6} placeholder="Expanded textarea..." />
            </div>
        </div>
    ),
};

/**
 * Real-world Kasana form example with icons
 */
export const KasanaFormExample: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => {
        const [taskName, setTaskName] = useState('');
        const [room, setRoom] = useState('');
        const [duration, setDuration] = useState('');
        const [notes, setNotes] = useState('');
        const [taskNameError, setTaskNameError] = useState('');

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (!taskName.trim()) {
                setTaskNameError('Task name is required');
                return;
            }
            setTaskNameError('');
            // Submit form...
        };

        return (
            <form onSubmit={handleSubmit} className="w-96 space-y-4">
                <div>
                    <Text
                        as="label"
                        size="sm"
                        weight="medium"
                        className="mb-2 block"
                    >
                        Task Name *
                    </Text>
                    <Input
                        icon={Search}
                        type="text"
                        placeholder="e.g., Clean kitchen counters"
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                        error={taskNameError}
                    />
                </div>

                <div>
                    <Text
                        as="label"
                        size="sm"
                        weight="medium"
                        className="mb-2 block"
                    >
                        Room
                    </Text>
                    <Input
                        icon={Home}
                        type="text"
                        placeholder="e.g., Kitchen"
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                    />
                </div>

                <div>
                    <Text
                        as="label"
                        size="sm"
                        weight="medium"
                        className="mb-2 block"
                    >
                        Duration (minutes)
                    </Text>
                    <Input
                        icon={Calendar}
                        type="number"
                        placeholder="10"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    />
                </div>

                <div>
                    <Text
                        as="label"
                        size="sm"
                        weight="medium"
                        className="mb-2 block"
                    >
                        Notes
                    </Text>
                    <Textarea
                        rows={3}
                        placeholder="Additional details about this task..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                    />
                </div>

                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="rounded-md bg-terracotta-500 px-4 py-2 text-white hover:bg-terracotta-600"
                    >
                        Add Task
                    </button>
                    <button
                        type="button"
                        className="rounded-md border border-border px-4 py-2 hover:bg-accent"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        );
    },
};

/**
 * Focus states demonstration
 */
export const FocusStates: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-6">
            <div>
                <Text size="lg" weight="semibold" className="mb-4">
                    Focus State Demo
                </Text>
                <Text size="sm" variant="muted" className="mb-4">
                    Click or tab into the fields below to see the Kasana focus
                    ring (Terracotta accent)
                </Text>
            </div>

            <div className="space-y-4">
                <Input placeholder="Tab into me to see focus ring" />
                <Input
                    placeholder="Error focus ring"
                    error="This field has an error"
                />
                <Textarea placeholder="Textarea focus ring" rows={3} />
            </div>
        </div>
    ),
};
