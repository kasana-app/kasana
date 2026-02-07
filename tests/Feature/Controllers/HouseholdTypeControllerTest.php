<?php

declare(strict_types=1);

use App\Models\User;

test('redirects to login if not authenticated',
    /**
     * @throws Throwable
     */
    function (): void {
        $response = $this->get(route('onboarding.household-type.create'));

        $response->assertRedirect(route('login'));
    }
);

test('shows onboarding page when authenticated',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->actingAs($user);

        $response = $this->get(route('onboarding.household-type.create'));

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page->component('onboarding-household-type/create')
        );
    }
);
