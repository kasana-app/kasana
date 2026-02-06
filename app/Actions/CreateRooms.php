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
        $rooms = [];

        // Standard rooms (always created)
        $rooms[] = ['name' => 'Kitchen', 'icon' => '🍳', 'room_category' => RoomCategory::Kitchen];
        $rooms[] = ['name' => 'Living Room', 'icon' => '🛋️', 'room_category' => RoomCategory::LivingRoom];
        $rooms[] = ['name' => 'Laundry', 'icon' => '🧺', 'room_category' => RoomCategory::Laundry];

        // Bedrooms
        for ($i = 1; $i <= ($onboardingData['bedrooms'] ?? 0); $i++) {
            $rooms[] = [
                'name' => $i === 1 ? 'Bedroom' : "Bedroom {$i}",
                'icon' => '🛏️',
                'room_category' => RoomCategory::Bedroom,
            ];
        }

        // Bathrooms
        for ($i = 1; $i <= ($onboardingData['bathrooms'] ?? 0); $i++) {
            $rooms[] = [
                'name' => $i === 1 ? 'Bathroom' : "Bathroom {$i}",
                'icon' => '🛁',
                'room_category' => RoomCategory::Bathroom,
            ];
        }

        // Pet area (if pets > 0)
        $totalPets = array_sum($onboardingData['pets'] ?? []);
        if ($totalPets > 0) {
            $rooms[] = ['name' => 'Pet Care', 'icon' => '🐾', 'room_category' => RoomCategory::Pet];
        }

        return collect($rooms)->map(fn ($room) => $household->rooms()->create($room));
    }
}
