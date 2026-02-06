<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\RoomCategory;
use App\Models\Household;
use App\Models\Room;
use Illuminate\Database\Eloquent\Collection;

final readonly class CreateRooms
{
    /**
     * @param  array<string, mixed>  $onboardingData
     * @return Collection<int, Room>
     */
    public function handle(Household $household, array $onboardingData): Collection
    {
        /** @var array<int, array<string, mixed>> $rooms */
        $rooms = [];
        $sortOrder = 1;

        // Standard rooms (always created)
        $rooms[] = ['name' => 'Kitchen', 'icon' => '🍳', 'room_category' => RoomCategory::Kitchen, 'sort_order' => $sortOrder++];
        $rooms[] = ['name' => 'Living Room', 'icon' => '🛋️', 'room_category' => RoomCategory::LivingRoom, 'sort_order' => $sortOrder++];
        $rooms[] = ['name' => 'Laundry', 'icon' => '🧺', 'room_category' => RoomCategory::Laundry, 'sort_order' => $sortOrder++];

        // Bedrooms
        for ($i = 1; $i <= ($onboardingData['bedrooms'] ?? 0); $i++) {
            $rooms[] = [
                'name' => $i === 1 ? 'Bedroom' : "Bedroom {$i}",
                'icon' => '🛏️',
                'room_category' => RoomCategory::Bedroom,
                'sort_order' => $sortOrder++,
            ];
        }

        // Bathrooms
        for ($i = 1; $i <= ($onboardingData['bathrooms'] ?? 0); $i++) {
            $rooms[] = [
                'name' => $i === 1 ? 'Bathroom' : "Bathroom {$i}",
                'icon' => '🛁',
                'room_category' => RoomCategory::Bathroom,
                'sort_order' => $sortOrder++,
            ];
        }

        // Pet area (if pets > 0)
        /** @var array<string, int> $pets */
        $pets = $onboardingData['pets'] ?? [];
        $totalPets = array_sum($pets);
        if ($totalPets > 0) {
            $rooms[] = ['name' => 'Pet Care', 'icon' => '🐾', 'room_category' => RoomCategory::Pet, 'sort_order' => $sortOrder++];
        }

        $createdRooms = collect($rooms)->map(
            /** @param array<string, mixed> $room */
            fn (array $room): Room => $household->rooms()->create($room)
        );

        /** @var Collection<int, Room> $result */
        $result = Room::query()->whereIn('id', $createdRooms->pluck('id'))->get();

        return $result;
    }
}
