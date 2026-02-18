import { EmojiIcon, type EmojiType } from '@/components/atoms/EmojiIcon';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingRooms from '@/routes/onboarding/rooms';
import type { HouseholdOnboarding } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { ChevronRight, LoaderCircle, Minus, Plus } from 'lucide-react';
import { useRef } from 'react';

interface RoomCategory {
    value: number;
    name: string;
    label: string;
    icon: string;
}

interface Room {
    category: number;
    name: string;
    quantity: number;
}

interface SavedRoom {
    category: number;
    name: string;
    quantity: number;
}

export interface RoomsCreateProps {
    householdOnboarding: HouseholdOnboarding;
    currentStep: number;
    totalSteps: number;
    backUrl?: string;
    savedRooms?: SavedRoom[] | null;
    roomCategories: RoomCategory[];
}

const DEFAULT_CATEGORY_NAMES = ['LivingRoom', 'Kitchen', 'Bathroom', 'Bedroom'];

const DEFAULT_ROOM_NAMES: Record<string, string> = {
    LivingRoom: 'Living Room',
    Kitchen: 'Kitchen',
    Bathroom: 'Bathroom',
    Bedroom: 'Bedroom',
};

function buildDefaultRooms(roomCategories: RoomCategory[]): Room[] {
    return DEFAULT_CATEGORY_NAMES.flatMap((name) => {
        const category = roomCategories.find((c) => c.name === name);

        if (!category) {
            return [];
        }

        return [
            {
                category: category.value,
                name: DEFAULT_ROOM_NAMES[name] ?? category.label,
                quantity: 1,
            },
        ];
    });
}

function initialRooms(
    roomCategories: RoomCategory[],
    savedRooms?: SavedRoom[] | null,
): Room[] {
    if (savedRooms && savedRooms.length > 0) {
        return savedRooms.map((r) => ({
            category: r.category,
            name: r.name,
            quantity: r.quantity,
        }));
    }

    return buildDefaultRooms(roomCategories);
}

export default function CreateHouseholdOnboardingRoomsPage({
    householdOnboarding,
    currentStep,
    totalSteps,
    backUrl,
    savedRooms,
    roomCategories,
}: RoomsCreateProps) {
    const initialRoomsRef = useRef<Room[]>(
        initialRooms(roomCategories, savedRooms),
    );

    const { data, setData, post, processing, errors } = useForm<{
        rooms: Room[];
    }>({
        rooms: initialRoomsRef.current,
    });

    const activeRoomNames = new Set(data.rooms.map((r) => r.name));

    const presetCategories = roomCategories.filter(
        (c) =>
            !DEFAULT_CATEGORY_NAMES.includes(c.name) &&
            !activeRoomNames.has(c.label),
    );

    function updateQuantity(index: number, delta: number) {
        const updated = data.rooms.map((room, i) => {
            if (i !== index) {
                return room;
            }

            return { ...room, quantity: room.quantity + delta };
        });

        setData(
            'rooms',
            updated.filter((r) => r.quantity > 0),
        );
    }

    function addPreset(category: RoomCategory) {
        setData('rooms', [
            ...data.rooms,
            { category: category.value, name: category.label, quantity: 1 },
        ]);
    }

    function submit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        post(onboardingRooms.store.url(householdOnboarding.id));
    }

    function handleBack() {
        if (!backUrl) {
            return;
        }

        const unchanged =
            JSON.stringify(data.rooms) ===
            JSON.stringify(initialRoomsRef.current);

        if (unchanged) {
            router.visit(backUrl);
            return;
        }

        router.post(
            onboardingRooms.store.url(householdOnboarding.id),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            { rooms: data.rooms, navigate_back: true } as any,
        );
    }

    function categoryIcon(categoryValue: number): EmojiType {
        const category = roomCategories.find((c) => c.value === categoryValue);

        return (category?.icon ?? 'general') as EmojiType;
    }

    return (
        <>
            <Head title="How many rooms does your home have?" />
            <HouseholdCreationLayout
                currentStep={currentStep}
                title="How many rooms does your home have?"
                description="We'll use this to build your cleaning schedule"
                totalSteps={totalSteps}
                showBack={!!backUrl}
                onBack={handleBack}
                footer={
                    <Button
                        type="submit"
                        form="rooms-form"
                        className="w-full"
                        size="lg"
                        disabled={processing || data.rooms.length === 0}
                    >
                        {processing && (
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                        )}
                        Continue <ChevronRight />
                    </Button>
                }
            >
                <form
                    id="rooms-form"
                    onSubmit={submit}
                    className="flex flex-1 flex-col"
                >
                    <div className="flex flex-col gap-2">
                        {data.rooms.map((room, index) => (
                            <div
                                key={`${room.name}-${room.category}`}
                                className="flex items-center justify-between rounded-xl bg-white px-4 py-3 dark:bg-neutral-800"
                            >
                                <span className="flex items-center gap-3 text-sm font-medium">
                                    <EmojiIcon
                                        emoji={categoryIcon(room.category)}
                                        size="lg"
                                    />
                                    {room.name}
                                </span>

                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateQuantity(index, -1)
                                        }
                                        className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted/80"
                                        aria-label={`Decrease ${room.name}`}
                                    >
                                        <Minus className="h-3 w-3" />
                                    </button>

                                    <span className="w-4 text-center text-sm font-semibold">
                                        {room.quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => updateQuantity(index, 1)}
                                        disabled={room.quantity >= 10}
                                        className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted/80 disabled:opacity-40"
                                        aria-label={`Increase ${room.name}`}
                                    >
                                        <Plus className="h-3 w-3" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {presetCategories.length > 0 && (
                        <div className="mt-6">
                            <p className="mb-3 text-sm text-muted-foreground">
                                Add more spaces
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {presetCategories.map((category) => (
                                    <button
                                        key={category.value}
                                        type="button"
                                        onClick={() => addPreset(category)}
                                        className="flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-sm transition-colors hover:bg-muted dark:bg-neutral-800"
                                    >
                                        <EmojiIcon
                                            emoji={category.icon as EmojiType}
                                            size="sm"
                                        />
                                        {category.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {errors.rooms && (
                        <p className="mt-4 text-center text-sm text-destructive">
                            {errors.rooms}
                        </p>
                    )}
                </form>
            </HouseholdCreationLayout>
        </>
    );
}
