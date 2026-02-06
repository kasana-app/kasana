import type { Meta, StoryObj } from '@storybook/react-vite';
import { MonoText } from './MonoText';
import { getAllRoomTypes, RoomIcon } from './RoomIcon';
import { Text } from './Text';

const meta = {
    title: 'Atoms/Icons/RoomIcon',
    component: RoomIcon,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Emoji-based room indicators for Kasana v1. Displays consistent emoji icons for different room types (Kitchen 🍳, Bathroom 🛁, Bedroom 🛏️, etc.)',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof RoomIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default room icon (kitchen, medium size)
 */
export const DefaultIcon: Story = {
    args: {
        room: 'kitchen',
    },
};

/**
 * All room types available in Kasana
 */
export const AllRoomTypes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-3 gap-6">
            {getAllRoomTypes().map((room) => (
                <div key={room} className="flex flex-col items-center gap-2">
                    <RoomIcon room={room} size="3xl" />
                    <Text size="sm" className="capitalize">
                        {room.replace('-', ' ')}
                    </Text>
                </div>
            ))}
        </div>
    ),
};

/**
 * All available sizes
 */
export const AllSizes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        xs
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="xs" />
                <Text size="sm" variant="muted">
                    text-xs
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        sm
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="sm" />
                <Text size="sm" variant="muted">
                    text-sm
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        md
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="md" />
                <Text size="sm" variant="muted">
                    text-base (Default)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        lg
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="lg" />
                <Text size="sm" variant="muted">
                    text-lg
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        xl
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="xl" />
                <Text size="sm" variant="muted">
                    text-xl
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        2xl
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="2xl" />
                <Text size="sm" variant="muted">
                    text-2xl
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        3xl
                    </Text>
                </div>
                <RoomIcon room="kitchen" size="3xl" />
                <Text size="sm" variant="muted">
                    text-3xl
                </Text>
            </div>
        </div>
    ),
};

/**
 * Room icons with labels
 */
export const WithLabels: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-3">
            <RoomIcon room="kitchen" size="lg" showLabel />
            <RoomIcon room="bathroom" size="lg" showLabel />
            <RoomIcon room="bedroom" size="lg" showLabel />
            <RoomIcon room="living-room" size="lg" showLabel />
            <RoomIcon room="laundry" size="lg" showLabel />
            <RoomIcon room="general" size="lg" showLabel />
            <RoomIcon room="outdoor" size="lg" showLabel />
            <RoomIcon room="pet" size="lg" showLabel />
            <RoomIcon room="balcony" size="lg" showLabel />
        </div>
    ),
};

/**
 * Room icons in TaskMeta context (how they'll be used in TaskCard)
 */
export const InTaskMeta: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <RoomIcon room="kitchen" size="sm" />
                <Text size="sm" variant="muted">
                    Kitchen
                </Text>
                <Text size="sm" variant="muted">
                    ·
                </Text>
                <MonoText size="sm" variant="muted">
                    10 min
                </MonoText>
            </div>
            <div className="flex items-center gap-2">
                <RoomIcon room="bathroom" size="sm" />
                <Text size="sm" variant="muted">
                    Bathroom
                </Text>
                <Text size="sm" variant="muted">
                    ·
                </Text>
                <MonoText size="sm" variant="muted">
                    15 min
                </MonoText>
            </div>
            <div className="flex items-center gap-2">
                <RoomIcon room="bedroom" size="sm" />
                <Text size="sm" variant="muted">
                    Bedroom
                </Text>
                <Text size="sm" variant="muted">
                    ·
                </Text>
                <MonoText size="sm" variant="muted">
                    20 min
                </MonoText>
            </div>
            <div className="flex items-center gap-2">
                <RoomIcon room="living-room" size="sm" />
                <Text size="sm" variant="muted">
                    Living Room
                </Text>
                <Text size="sm" variant="muted">
                    ·
                </Text>
                <MonoText size="sm" variant="muted">
                    25 min
                </MonoText>
            </div>
        </div>
    ),
};

/**
 * Room icons in a task list
 */
export const InTaskList: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="w-80 space-y-2">
            <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                <div className="mt-1">
                    <RoomIcon room="kitchen" size="lg" />
                </div>
                <div className="flex-1">
                    <Text weight="medium">Clean kitchen counters</Text>
                    <div className="mt-1 flex items-center gap-2">
                        <Text size="sm" variant="muted">
                            Kitchen
                        </Text>
                        <Text size="sm" variant="muted">
                            ·
                        </Text>
                        <MonoText size="sm" variant="muted">
                            10 min
                        </MonoText>
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                <div className="mt-1">
                    <RoomIcon room="bathroom" size="lg" />
                </div>
                <div className="flex-1">
                    <Text weight="medium">Clean toilet</Text>
                    <div className="mt-1 flex items-center gap-2">
                        <Text size="sm" variant="muted">
                            Bathroom
                        </Text>
                        <Text size="sm" variant="muted">
                            ·
                        </Text>
                        <MonoText size="sm" variant="muted">
                            5 min
                        </MonoText>
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                <div className="mt-1">
                    <RoomIcon room="bedroom" size="lg" />
                </div>
                <div className="flex-1">
                    <Text weight="medium">Make bed</Text>
                    <div className="mt-1 flex items-center gap-2">
                        <Text size="sm" variant="muted">
                            Bedroom
                        </Text>
                        <Text size="sm" variant="muted">
                            ·
                        </Text>
                        <MonoText size="sm" variant="muted">
                            3 min
                        </MonoText>
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                <div className="mt-1">
                    <RoomIcon room="living-room" size="lg" />
                </div>
                <div className="flex-1">
                    <Text weight="medium">Vacuum living room</Text>
                    <div className="mt-1 flex items-center gap-2">
                        <Text size="sm" variant="muted">
                            Living Room
                        </Text>
                        <Text size="sm" variant="muted">
                            ·
                        </Text>
                        <MonoText size="sm" variant="muted">
                            10 min
                        </MonoText>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Room filter buttons
 */
export const AsFilterButtons: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="flex flex-wrap gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border-2 border-terracotta-500 bg-terracotta-50 px-3 py-2 dark:bg-terracotta-950">
                <RoomIcon room="kitchen" size="md" />
                <Text size="sm" weight="medium">
                    Kitchen
                </Text>
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 hover:bg-accent">
                <RoomIcon room="bathroom" size="md" />
                <Text size="sm">Bathroom</Text>
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 hover:bg-accent">
                <RoomIcon room="bedroom" size="md" />
                <Text size="sm">Bedroom</Text>
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 hover:bg-accent">
                <RoomIcon room="living-room" size="md" />
                <Text size="sm">Living Room</Text>
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 hover:bg-accent">
                <RoomIcon room="laundry" size="md" />
                <Text size="sm">Laundry</Text>
            </button>
        </div>
    ),
};

/**
 * Room cards/tiles
 */
export const AsRoomCards: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-3 rounded-xl border border-border p-6 hover:border-terracotta-500 hover:bg-accent">
                <RoomIcon room="kitchen" size="3xl" />
                <Text weight="medium">Kitchen</Text>
                <MonoText size="sm" variant="muted">
                    12 tasks
                </MonoText>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl border border-border p-6 hover:border-terracotta-500 hover:bg-accent">
                <RoomIcon room="bathroom" size="3xl" />
                <Text weight="medium">Bathroom</Text>
                <MonoText size="sm" variant="muted">
                    8 tasks
                </MonoText>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl border border-border p-6 hover:border-terracotta-500 hover:bg-accent">
                <RoomIcon room="bedroom" size="3xl" />
                <Text weight="medium">Bedroom</Text>
                <MonoText size="sm" variant="muted">
                    6 tasks
                </MonoText>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl border border-border p-6 hover:border-terracotta-500 hover:bg-accent">
                <RoomIcon room="living-room" size="3xl" />
                <Text weight="medium">Living Room</Text>
                <MonoText size="sm" variant="muted">
                    5 tasks
                </MonoText>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl border border-border p-6 hover:border-terracotta-500 hover:bg-accent">
                <RoomIcon room="laundry" size="3xl" />
                <Text weight="medium">Laundry</Text>
                <MonoText size="sm" variant="muted">
                    4 tasks
                </MonoText>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl border border-border p-6 hover:border-terracotta-500 hover:bg-accent">
                <RoomIcon room="pet" size="3xl" />
                <Text weight="medium">Pet Care</Text>
                <MonoText size="sm" variant="muted">
                    3 tasks
                </MonoText>
            </div>
        </div>
    ),
};
