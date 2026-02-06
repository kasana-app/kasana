<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use App\Models\Household;
use App\Models\HouseholdInvite;
use App\Models\User;
use App\Queries\HouseholdInviteQuery;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->query = new HouseholdInviteQuery();
    }
);

test('forHousehold filters by household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $builder = ($this->query)()->forHousehold($household)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Basic')
            ->and($wheres[0]['column'])->toBe('household_id')
            ->and($wheres[0]['value'])->toBe($household->id);
    }
);

test('byEmail filters by email',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byEmail('test@example.com')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Basic')
            ->and($wheres[0]['column'])->toBe('email')
            ->and($wheres[0]['value'])->toBe('test@example.com');
    }
);

test('byToken filters by token',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byToken('abc123')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Basic')
            ->and($wheres[0]['column'])->toBe('token')
            ->and($wheres[0]['value'])->toBe('abc123');
    }
);

test('invitedBy filters by user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $builder = ($this->query)()->invitedBy($user)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Basic')
            ->and($wheres[0]['column'])->toBe('invited_by')
            ->and($wheres[0]['value'])->toBe($user->id);
    }
);

test('withStatus filters by status',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withStatus(InviteStatus::Pending)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Basic')
            ->and($wheres[0]['column'])->toBe('status')
            ->and($wheres[0]['value'])->toBe(InviteStatus::Pending);
    }
);

test('pending filters by pending status',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->pending()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('status')
            ->and($wheres[0]['value'])->toBe(InviteStatus::Pending);
    }
);

test('accepted filters by accepted status',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->accepted()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('status')
            ->and($wheres[0]['value'])->toBe(InviteStatus::Accepted);
    }
);

test('expired filters by past expiration',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->expired()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('expires_at')
            ->and($wheres[0]['operator'])->toBe('<');
    }
);

test('notExpired filters by future expiration',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->notExpired()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('expires_at')
            ->and($wheres[0]['operator'])->toBe('>=');
    }
);

test('valid combines pending and notExpired',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->valid()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(2)
            ->and($wheres[0]['column'])->toBe('status')
            ->and($wheres[0]['value'])->toBe(InviteStatus::Pending)
            ->and($wheres[1]['column'])->toBe('expires_at')
            ->and($wheres[1]['operator'])->toBe('>=');
    }
);

test('forRole filters by role',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->forRole(HouseholdRole::Member)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('role')
            ->and($wheres[0]['value'])->toBe(HouseholdRole::Member);
    }
);

test('withHousehold eager loads household',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withHousehold()->builder();

        expect($builder->getEagerLoads())->toHaveKey('household');
    }
);

test('withInvitedBy eager loads invitedBy',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withInvitedBy()->builder();

        expect($builder->getEagerLoads())->toHaveKey('invitedBy');
    }
);

test('latest orders by created_at desc',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->latest()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(1)
            ->and($orders[0]['column'])->toBe('created_at')
            ->and($orders[0]['direction'])->toBe('desc');
    }
);

test('chaining multiple filters',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $builder = ($this->query)()
            ->forHousehold($household)
            ->pending()
            ->notExpired()
            ->forRole(HouseholdRole::Member)
            ->latest()
            ->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(4)
            ->and($builder->getQuery()->orders)->toHaveCount(1);
    }
);

test('first returns single invite',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'email' => 'unique@example.com',
        ]);

        $result = ($this->query)()->byEmail('unique@example.com')->first();

        expect($result)->toBeInstanceOf(HouseholdInvite::class)
            ->and($result->id)->toBe($invite->id);
    }
);

test('get returns collection',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        HouseholdInvite::factory()->count(3)->createQuietly([
            'household_id' => $household->id,
        ]);

        $result = ($this->query)()->forHousehold($household)->get();

        expect($result)->toBeInstanceOf(Illuminate\Database\Eloquent\Collection::class)
            ->and($result)->toHaveCount(3);
    }
);

test('count returns number of results',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        HouseholdInvite::factory()->count(5)->createQuietly([
            'household_id' => $household->id,
        ]);

        $count = ($this->query)()->forHousehold($household)->count();

        expect($count)->toBe(5);
    }
);

test('clone prevents builder sharing',
    /**
     * @throws Throwable
     */
    function (): void {
        $query1 = ($this->query)()->pending();
        $query2 = ($this->query)()->accepted();

        $wheres1 = $query1->builder()->getQuery()->wheres;
        $wheres2 = $query2->builder()->getQuery()->wheres;

        expect($wheres1[0]['value'])->toBe(InviteStatus::Pending)
            ->and($wheres2[0]['value'])->toBe(InviteStatus::Accepted);
    }
);
