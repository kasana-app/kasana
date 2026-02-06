<?php

declare(strict_types=1);

it('has welcome page', function (): void {
    $pendingAwaitablePage = visit('/');

    $pendingAwaitablePage->assertSee('Laravel');
});
