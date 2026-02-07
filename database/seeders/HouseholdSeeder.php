<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Actions\CreateHousehold;
use App\Actions\SetActiveHousehold;
use App\Enums\HomeType;
use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use App\Exceptions\UserDoesNotHaveAccessToHouseholdException;
use App\Models\Room;
use App\Models\User;
use App\Queries\UserQuery;
use Illuminate\Database\Seeder;

final class HouseholdSeeder extends Seeder
{
    public function __construct(
        private readonly CreateHousehold $createHousehold,
        private readonly SetActiveHousehold $setActiveHousehold,
        private readonly UserQuery $userQuery,
    ) {}

    /**
     * @throws UserDoesNotHaveAccessToHouseholdException
     */
    public function run(): void
    {

        /** @var User $soniaCorreia */
        $soniaCorreia = ($this->userQuery)()
            ->byEmail('user.with.household@kasana.app')
            ->first();

        /** @var User $catarinaBarrento */
        $catarinaBarrento = ($this->userQuery)()
            ->byEmail('catarina.barrento@gmail.com')
            ->first();

        /** @var User|null $beatrizBarrento */
        $beatrizBarrento = ($this->userQuery)()
            ->byEmail('beatriz.barrento@gmail.com')
            ->first();

        $household = $this->createHousehold->handle(
            attributes: [
                'name' => 'Barrento Household',
                'type' => HouseholdType::Family,
                'home_type' => HomeType::Apartment,
            ]
        );

        $secondHousehold = $this->createHousehold->handle(
            attributes: [
                'name' => 'Correia Household',
                'type' => HouseholdType::Family,
                'home_type' => HomeType::Apartment,
            ]
        );

        $soniaCorreia->households()->attach(
            ids: [$household->id, $secondHousehold->id],
            attributes: [
                'role' => HouseholdRole::Owner,
                'joined_at' => now(),
            ]
        );

        $catarinaBarrento->households()->attach(
            ids: [$household->id],
            attributes: [
                'role' => HouseholdRole::Member,
                'joined_at' => now(),
            ]
        );

        if ($beatrizBarrento) {
            $beatrizBarrento->households()->attach(
                ids: [$household->id],
                attributes: [
                    'role' => HouseholdRole::Member,
                    'joined_at' => now(),
                ]
            );
        }

        $this->setActiveHousehold->handle(
            user: $soniaCorreia,
            householdId: $household->id
        );

        Room::factory()
            ->for($household)
            ->count(5)
            ->create();

    }
}
