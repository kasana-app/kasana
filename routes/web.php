<?php

declare(strict_types=1);

use App\Http\Controllers\EarlyBirdController;
use App\Http\Controllers\HouseholdOnboardingController;
use App\Http\Controllers\HouseholdOnboardingHomeTypeController;
use App\Http\Controllers\HouseholdOnboardingHouseholdTypeController;
use App\Http\Controllers\HouseholdOnboardingNameController;
use App\Http\Controllers\HouseholdOnboardingRoomsController;
use App\Http\Controllers\HouseholdSelectorController;
use App\Http\Controllers\LandingController;
use App\Http\Controllers\SessionController;
use App\Http\Controllers\SocialAuthCallbackController;
use App\Http\Controllers\SocialAuthRedirectController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\UserEmailResetNotification;
use App\Http\Controllers\UserEmailVerification;
use App\Http\Controllers\UserEmailVerificationNotificationController;
use App\Http\Controllers\UserPasswordController;
use App\Http\Controllers\UserProfileController;
use App\Http\Controllers\UserTwoFactorAuthenticationController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [LandingController::class, 'index'])
    ->name('home');

Route::middleware(['auth', 'verified', 'household-required'])->group(function (): void {
    Route::get('dashboard', fn () => Inertia::render('dashboard'))->name('dashboard');
    Route::get('rooms', fn () => Inertia::render('rooms'))->name('rooms');
    Route::get('tasks', fn () => Inertia::render('tasks'))->name('tasks');
    Route::get('achievements', fn () => Inertia::render('achievements'))->name('achievements');
    Route::get('household', fn () => Inertia::render('household'))->name('household');
});

Route::middleware('auth')->group(function (): void {
    // Household Selection...
    Route::get('households/select', [HouseholdSelectorController::class, 'index'])
        ->name('households.select');
    Route::patch('households/switch', [HouseholdSelectorController::class, 'update'])
        ->name('households.switch');

    // Household Creation...
    Route::get('household/create', fn () => Inertia::render('household-create'))
        ->name('household.create');

    // User...
    Route::delete('user', [UserController::class, 'destroy'])->name('user.destroy');

    // User Profile...
    Route::redirect('settings', '/settings/profile');
    Route::get('settings/profile', [UserProfileController::class, 'edit'])->name('user-profile.edit');
    Route::patch('settings/profile', [UserProfileController::class, 'update'])->name('user-profile.update');

    // User Password...
    Route::get('settings/password', [UserPasswordController::class, 'edit'])->name('password.edit');
    Route::put('settings/password', [UserPasswordController::class, 'update'])
        ->middleware('throttle:6,1')
        ->name('password.update');

    // Appearance...
    Route::get('settings/appearance', fn () => Inertia::render('appearance/update'))->name('appearance.edit');

    // User Two-Factor Authentication...
    Route::get('settings/two-factor', [UserTwoFactorAuthenticationController::class, 'show'])
        ->name('two-factor.show');
});

Route::middleware('guest')->group(function (): void {
    // User...
    Route::get('register', [UserController::class, 'create'])
        ->name('register');
    Route::post('register', [UserController::class, 'store'])
        ->name('register.store');

    Route::post('early-bird', [EarlyBirdController::class, 'store'])
        ->name('early-bird.store');

    // User Password...
    Route::get('reset-password/{token}', [UserPasswordController::class, 'create'])
        ->name('password.reset');
    Route::post('reset-password', [UserPasswordController::class, 'store'])
        ->name('password.store');

    // User Email Reset Notification...
    Route::get('forgot-password', [UserEmailResetNotification::class, 'create'])
        ->name('password.request');
    Route::post('forgot-password', [UserEmailResetNotification::class, 'store'])
        ->name('password.email');

    // Session...
    Route::get('login', [SessionController::class, 'create'])
        ->name('login');
    Route::post('login', [SessionController::class, 'store'])
        ->name('login.store');

    // OAuth Authentication...
    Route::prefix('auth')->name('auth.')->group(function (): void {
        Route::get('{socialAuthProvider}', [SocialAuthRedirectController::class, 'index'])
            ->name('redirect');
        Route::get('{socialAuthProvider}/callback', [SocialAuthCallbackController::class, 'index'])
            ->where('social-auth-provider', 'google')
            ->name('callback');
    });
});

Route::middleware('auth')->group(function (): void {
    // User Email Verification...
    Route::get('verify-email', [UserEmailVerificationNotificationController::class, 'create'])
        ->name('verification.notice');
    Route::post('email/verification-notification', [UserEmailVerificationNotificationController::class, 'store'])
        ->middleware('throttle:6,1')
        ->name('verification.send');

    // User Email Verification...
    Route::get('verify-email/{id}/{hash}', [UserEmailVerification::class, 'update'])
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    // Session...
    Route::post('logout', [SessionController::class, 'destroy'])
        ->name('logout');
});

Route::middleware(['auth'])->prefix('onboarding')->name('onboarding.')->group(function (): void {

    Route::get('/household', [HouseholdOnboardingController::class, 'create'])
        ->name('household.create');

    Route::post('/household', [HouseholdOnboardingController::class, 'store'])
        ->name('household.store');

    Route::get('/household/{householdOnboarding}/name', [HouseholdOnboardingNameController::class, 'create'])
        ->name('household-name.create');
    Route::post('/household/{householdOnboarding}/name', [HouseholdOnboardingNameController::class, 'store'])
        ->name('household-name.store');

    Route::get('/household/{householdOnboarding}/home-type', [HouseholdOnboardingHomeTypeController::class, 'create'])
        ->name('home-type.create');
    Route::post('/household/{householdOnboarding}/home-type', [HouseholdOnboardingHomeTypeController::class, 'store'])
        ->name('home-type.store');

    Route::get('/household/{householdOnboarding}/rooms', [HouseholdOnboardingRoomsController::class, 'create'])
        ->name('rooms.create');
    Route::post('/household/{householdOnboarding}/rooms', [HouseholdOnboardingRoomsController::class, 'store'])
        ->name('rooms.store');

    Route::get('/household/{householdOnboarding}/household-type', [HouseholdOnboardingHouseholdTypeController::class, 'create'])
        ->name('household-type.create');
    Route::post('/household/{householdOnboarding}/household-type', [HouseholdOnboardingHouseholdTypeController::class, 'store'])
        ->name('household-type.store');

});
