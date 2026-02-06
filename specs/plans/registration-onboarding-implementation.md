# Kasana Registration & Onboarding Implementation Plan

**Last Updated**: February 6, 2026  
**Status**: ✅ Planning Complete → Ready for Implementation  
**Target**: MVP (Phase 1)  
**Current Branch**: `main` (will create feature branch for implementation)  
**Storage Strategy**: Progressive database storage with resume capability

## 🎯 Quick Reference - Final Architecture

- **Storage:** Progressive database (not session-only) with `onboarding_completed_at` timestamp
- **Resume:** Auto-redirect to incomplete step for first incomplete household only
- **Members:** Collect name + email + role, send invites AFTER onboarding completes
- **Controllers:** One per step (7 total) with method-level dependency injection
- **Actions:** 6 actions with dependencies injected at method level (NOT constructor)
- **One Incomplete Household:** User can only have one incomplete household at a time
- **Start Over:** DeleteIncompleteHousehold action for clean deletion

---

## Table of Contents

1. [Overview](#overview)
2. [Current State Assessment](#current-state-assessment)
3. [Complete User Journey](#complete-user-journey)
4. [Actions Inventory](#actions-inventory)
5. [Sprint Breakdown](#sprint-breakdown)
6. [File Structure](#file-structure)
7. [Testing Strategy](#testing-strategy)
8. [Open Questions & Decisions](#open-questions--decisions)

---

## Overview

### Goal

Enable users to go from **registration → productive usage** with an AI-generated cleaning plan in under 3 minutes.

### Complete Flow

```
Welcome → Registration → Onboarding (5 steps) → AI Generation → Preview → Dashboard
```

### Key Features

- **Frictionless registration** with name, email, password
- **5-step onboarding** to gather household context
- **Progressive database storage** - data persists as user progresses
- **Resume capability** - automatic resume if user leaves during onboarding
- **Member invites** - collect name + email, send invites during completion
- **AI-powered task generation** from templates (36 pre-seeded tasks)
- **Preview & confirmation** before entering the app
- **One incomplete household** per user at a time

### Design Reference

All UI components and flows reference:

- `specs/plans/prototypes/kasana-registration.jsx` - Complete registration flow
- `specs/plans/prototypes/kasana-prototype.jsx` - Main app with task management

---

## Current State Assessment

### ✅ Already Built

**Authentication Foundation:**

- ✅ Laravel Fortify configured for auth
- ✅ User model with email verification + 2FA support
- ✅ Registration route + controller + page (`user/create.tsx`)
- ✅ Login/logout functionality

**Data Models (All tested, 100% coverage):**

- ✅ User (with preferences)
- ✅ Household (with type enum: Solo/Couple/Family/Roommates/Vacation/STR)
- ✅ UserPreference (locale, timezone, notifications, default_household_id)
- ✅ HouseholdInvite (for inviting members)
- ✅ Room (household rooms/spaces)
- ✅ TaskTemplate (36 seeded templates ready)
- ✅ ScheduledTask (active scheduled tasks)
- ✅ TaskCompletion (completion records)

**Actions:**

- ✅ User CRUD (CreateUser, UpdateUser, DeleteUser)
- ✅ Password management (CreateUserPassword, UpdateUserPassword)
- ✅ Household invites (Create, Accept, Cancel, Resend)

**Query Classes:**

- ✅ All 5 Query Classes with 100 tests

**Design System:**

- ✅ Tailwind CSS v4 token system
- ✅ Terracotta + Sage + Stone color palette
- ✅ Typography system (Outfit, Plus Jakarta Sans, JetBrains Mono)
- ✅ Input components with icon support (local Storybook)

### ❌ Missing for Onboarding

**Backend:**

- ❌ 7 Onboarding Controllers (one per step + completion + preview)
- ❌ 5 Form Request classes for validation
- ❌ 6 Action classes (CreateHousehold, CreateRooms, DeleteIncompleteHousehold, etc.)
- ❌ Migration: Add `onboarding_completed_at` to households table
- ❌ Onboarding routes (`/onboarding/*`)
- ❌ Resume onboarding logic (auto-detect incomplete household)

**Frontend:**

- ❌ 7 React pages (5 steps + generating + preview)
- ❌ 4 Components (ProgressBar, OptionCard, CounterInput, MemberInput)

**Other:**

- ❌ Migration to add `home_type` column or use `settings` JSON in households
- ❌ Tests for all new controllers and actions

---

## Complete User Journey

### Screen 1: Welcome ✅ (Exists)

**Route:** `GET /`  
**Page:** `resources/js/Pages/welcome.tsx`  
**Status:** Exists, may need styling update

**What happens:**

- User sees app intro, features, branding
- Options: "Get Started" → Registration OR "Login" → Login

**Backend:** None (static page)

---

### Screen 2: Registration ✅ (Partially Exists)

**Route:** `GET /register`, `POST /register`  
**Controller:** `UserController@create`, `UserController@store`  
**Page:** `resources/js/Pages/user/create.tsx`  
**Status:** Exists, needs redirect update

**What happens:**

- User enters: name, email, password
- Optional: Social auth (Google/Apple) - **deferred to Phase 2+**
- Validation: email format, password 8+ chars, required fields
- On submit: Create user account

**Current Behavior:**

```php
// UserController@store
return redirect()->intended(route('dashboard', absolute: false));
```

**Required Change:**

```php
// Redirect to onboarding instead
return to_route('onboarding.household-type.create');
```

**Data Flow:**

```
Form → POST /register → CreateUser action → User created → Redirect to onboarding
```

---

### Screen 3: Onboarding Step 1 - Household Type ❌ (NEW)

**Route:** `GET /onboarding/household-type`, `POST /onboarding/household-type`, `DELETE /onboarding/household-type`  
**Controller:** `HouseholdTypeController@create`, `@store`, `@destroy`  
**Page:** `resources/js/Pages/onboarding/household-type.tsx`  
**Component:** `OptionCard` (needs to be built)

**What happens:**

- Check for existing incomplete household → resume automatically
- Check for completed household → redirect to dashboard
- User selects household type: Solo / Couple / Family / Roommates / Vacation / Short-Term Rental
- **Creates household in database immediately** with `onboarding_completed_at: null`
- Attaches user as Owner
- Stores `household_id` in session

**Database Changes:**

```php
// Household created with:
Household::create([
    'name' => "{$user->name}'s Home",
    'type' => HouseholdType::Family,
    'settings' => [],
    'onboarding_completed_at' => null, // Marks as incomplete
]);

// User attached:
$household->users()->attach($user->id, [
    'role' => HouseholdRole::Owner,
    'joined_at' => now(),
]);

// Session stores household_id:
session(['onboarding.household_id' => $household->id]);
```

**Backend Logic:**

```php
final readonly class HouseholdTypeController
{
    public function create(Request $request, #[CurrentUser] User $user): Response
    {
        // Check for incomplete household (resume capability)
        // ONLY checks for incomplete household - auto-redirects to the step that needs completion
        $incompleteHousehold = $user->households()
            ->whereNull('onboarding_completed_at')
            ->first();

        if ($incompleteHousehold) {
            // Resume onboarding - auto-redirect to incomplete step
            $request->session()->put('onboarding.household_id', $incompleteHousehold->id);

            $settings = $incompleteHousehold->settings ?? [];

            // Determine which step needs completion based on settings
            if (empty($settings['bedrooms'] ?? null)) {
                return redirect()->route('onboarding.rooms.create');
            }
            if (empty($settings['home_type'] ?? null)) {
                return redirect()->route('onboarding.home-type.create');
            }
            if (empty($settings['pets'] ?? null)) {
                return redirect()->route('onboarding.pets.create');
            }
            if (empty($settings['members'] ?? null)) {
                return redirect()->route('onboarding.members.create');
            }

            // All steps filled, go to completion
            return redirect()->route('onboarding.complete.create');
        }

        // Check if user already has completed household (redirect to dashboard)
        if ($user->households()->whereNotNull('onboarding_completed_at')->exists()) {
            return redirect()->route('dashboard');
        }

        return Inertia::render('onboarding/household-type', [
            'step' => 1,
            'totalSteps' => 5,
        ]);
    }

    public function store(
        StoreHouseholdTypeRequest $request,
        #[CurrentUser] User $user,
        CreateHousehold $createHousehold
    ): RedirectResponse {
        // Create household in database
        $household = $createHousehold->handle([
            'name' => "{$user->name}'s Home",
            'type' => $request->enum('household_type', HouseholdType::class),
            'settings' => [],
            'onboarding_completed_at' => null,
        ]);

        // Attach user as Owner
        $household->users()->attach($user->id, [
            'role' => HouseholdRole::Owner,
            'joined_at' => now(),
        ]);

        // Store household_id in session for subsequent steps
        $request->session()->put('onboarding.household_id', $household->id);

        return to_route('onboarding.rooms.create');
    }

    public function destroy(
        Request $request,
        #[CurrentUser] User $user,
        DeleteIncompleteHousehold $deleteIncompleteHousehold
    ): RedirectResponse {
        $incompleteHousehold = $user->households()
            ->whereNull('onboarding_completed_at')
            ->first();

        if ($incompleteHousehold) {
            // Action injected at method level
            $deleteIncompleteHousehold->handle($incompleteHousehold);
            $request->session()->forget('onboarding');
        }

        return redirect()->route('onboarding.household-type.create')
            ->with('status', 'Previous setup deleted. Starting fresh!');
    }
}
```

**Validation:**

```php
'household_type' => [
    'required',
    'string',
    Rule::enum(HouseholdType::class),
],
```

**Key Features:**

- ✅ Creates household immediately (not at the end)
- ✅ Auto-resumes if incomplete household exists
- ✅ Enforces one incomplete household per user
- ✅ Provides "Start Over" via DELETE endpoint

---

### Screen 4: Onboarding Step 2 - Room Counts ❌ (NEW)

**Route:** `GET /onboarding/rooms`, `POST /onboarding/rooms`  
**Controller:** `RoomsController@create`, `@store`  
**Page:** `resources/js/Pages/onboarding/rooms.tsx`  
**Component:** `CounterInput` (needs to be built)

**What happens:**

- Load household from session
- Display previous selections if user navigated back
- User sets bedroom count (0-6) and bathroom count (0-4)
- Note: Kitchen, living room, laundry auto-added later
- **Updates household.settings in database**

**Database Changes:**

```php
// Updates household settings:
$household->update([
    'settings' => [
        ...$household->settings,
        'bedrooms' => 2,
        'bathrooms' => 1,
    ],
]);
```

**Backend Logic:**

```php
public function create(Request $request): Response
{
    $householdId = $request->session()->get('onboarding.household_id');

    if (!$householdId) {
        return redirect()->route('onboarding.household-type.create');
    }

    $household = Household::query()->findOrFail($householdId);

    return Inertia::render('onboarding/rooms', [
        'step' => 2,
        'totalSteps' => 5,
        'previousSelection' => [
            'bedrooms' => $household->settings['bedrooms'] ?? 2,
            'bathrooms' => $household->settings['bathrooms'] ?? 1,
        ],
    ]);
}

public function store(StoreRoomsRequest $request): RedirectResponse
{
    $householdId = $request->session()->get('onboarding.household_id');
    $household = Household::query()->findOrFail($householdId);

    // Update settings in database
    $household->update([
        'settings' => [
            ...$household->settings,
            'bedrooms' => $request->integer('bedrooms'),
            'bathrooms' => $request->integer('bathrooms'),
        ],
    ]);

    return to_route('onboarding.home-type.create');
}
```

**Validation:**

```php
'bedrooms' => ['required', 'integer', 'min:0', 'max:6'],
'bathrooms' => ['required', 'integer', 'min:0', 'max:4'],
```

**Key Features:**

- ✅ Loads existing data from database (supports back navigation)
- ✅ Updates database immediately (not session)
- ✅ Data persists if user closes browser

---

### Screen 5: Onboarding Step 3 - Home Type ❌ (NEW)

**Route:** `GET /onboarding/home-type`, `POST /onboarding/home-type`  
**Controller:** `HomeTypeController@create`, `@store`  
**Page:** `resources/js/Pages/onboarding/home-type.tsx`  
**Component:** `OptionCard` (reused)

**What happens:**

- User selects home type: Apartment / House / Studio / Townhouse
- Stored in session (for future AI context)

**Session Data:**

```json
{
    "onboarding": {
        "household_type": "family",
        "home_type": "house",
        "bedrooms": 2,
        "bathrooms": 1
    }
}
```

**Storage Decision:**

- Store in Household `settings` JSON column: `{"home_type": "house"}`
- OR add `home_type` enum column (decision needed)

**Validation:**

```php
'home_type' => ['required', 'string', 'in:apartment,house,studio,townhouse'],
```

---

### Screen 6: Onboarding Step 4 - Pets ❌ (NEW)

**Route:** `GET /onboarding/pets`, `POST /onboarding/pets`  
**Controller:** `PetsController@create`, `@store`  
**Page:** `resources/js/Pages/onboarding/pets.tsx`  
**Component:** `CounterInput` (reused)

**What happens:**

- User sets pet counts: Dogs (0-5), Cats (0-5), Birds (0-5), Other (0-5)
- Used to generate pet-specific tasks (litter box, vacuum pet hair, etc.)
- Stored in session

**Session Data:**

```json
{
    "onboarding": {
        "household_type": "family",
        "home_type": "house",
        "bedrooms": 2,
        "bathrooms": 1,
        "pets": {
            "dogs": 1,
            "cats": 0,
            "birds": 0,
            "other": 0
        }
    }
}
```

**Storage Decision:**

- Store in Household `settings` JSON: `{"pets": {"dogs": 1, "cats": 0}}`

**Validation:**

```php
'dogs' => ['required', 'integer', 'min:0', 'max:5'],
'cats' => ['required', 'integer', 'min:0', 'max:5'],
'birds' => ['required', 'integer', 'min:0', 'max:5'],
'other' => ['required', 'integer', 'min:0', 'max:5'],
```

---

### Screen 7: Onboarding Step 5 - Household Members ❌ (NEW)

**Route:** `GET /onboarding/members`, `POST /onboarding/members`  
**Controller:** `MembersController@create`, `@store`  
**Page:** `resources/js/Pages/onboarding/members.tsx`  
**Component:** `MemberInput` (needs to be built - name + email fields)

**What happens:**

- User adds household member names + emails (limit 6)
- First member pre-filled with user's name + email
- Can add more members with their emails
- **During completion:** Members with emails will receive invites
- **Updates household.settings in database**

**Database Changes:**

```php
// Updates household settings with members (name + email):
$household->update([
    'settings' => [
        ...$household->settings,
        'members' => [
            ['name' => 'Francisco', 'email' => 'francisco@example.com', 'id' => 1],
            ['name' => 'Maria', 'email' => 'maria@example.com', 'id' => 2],
        ],
    ],
]);
```

**Settings Data Structure:**

```json
{
    "bedrooms": 2,
    "bathrooms": 1,
    "home_type": "house",
    "pets": {
        "dogs": 1,
        "cats": 0,
        "birds": 0,
        "other": 0
    },
    "members": [
        {
            "name": "Francisco",
            "email": "francisco@example.com",
            "role": "owner",
            "id": 1
        },
        {
            "name": "Maria",
            "email": "maria@example.com",
            "role": "member",
            "id": 2
        }
    ]
}
```

**Validation:**

```php
'members' => ['required', 'array', 'min:1', 'max:6'],
'members.*.name' => ['required', 'string', 'max:255'],
'members.*.email' => [
    'required',
    'email',
    'max:255',
    new ValidEmail,
],
'members.*.role' => [
    'required',
    'string',
    Rule::enum(HouseholdRole::class),
],
'members.*.id' => ['required', 'integer'],
```

**Key Features:**

- ✅ Collects name + email + role for each member
- ✅ First member (owner) pre-filled with user data and role
- ✅ Invites sent ONLY AFTER onboarding completes successfully
- ✅ Supports different roles per member (Owner, Admin, Member, Cleaner, etc.)

---

### Screen 8: AI Generating ❌ (NEW)

**Route:** `GET /onboarding/complete`, `POST /onboarding/complete`  
**Controller:** `CompleteController@create`, `@store`  
**Page:** `resources/js/Pages/onboarding/generating.tsx`

**What happens:**

- Loading screen with progress bar (simulated)
- Shows stages: "Analyzing your home..." → "Creating task templates..." → "Optimizing schedule..." → "Assigning to members..." → "Finalizing your plan..."
- Backend processes onboarding data via `POST /onboarding/complete`
- **Household already exists** - just creating rooms, tasks, and invites

**Backend Processing (CompleteOnboarding Action):**

```php
public function handle(Household $household): Household
{
    return DB::transaction(function () use ($household) {
        $settings = $household->settings;

        // 1. Create Rooms based on settings
        $rooms = $this->createRooms->handle($household, $settings);

        // 2. Generate Tasks from Templates
        $this->generateTasks->handle($household, $rooms, $settings);

        // 3. Send Member Invites
        $owner = $household->owners()->first();
        $members = $settings['members'] ?? [];

        foreach ($members as $member) {
            // Skip owner (already attached in Step 1)
            if ($member['email'] === $owner->email) {
                continue;
            }

            $existingUser = User::query()
                ->where('email', $member['email'])
                ->first();

            if ($existingUser) {
                // Attach existing user directly with their specified role
                $household->users()->attach($existingUser->id, [
                    'role' => HouseholdRole::from($member['role']),
                    'joined_at' => now(),
                    'invited_by' => $owner->id,
                ]);
            } else {
                // Create invite for non-existing user with specified role
                $this->createHouseholdInvite->handle($household, [
                    'email' => $member['email'],
                    'invited_by' => $owner->id,
                    'role' => HouseholdRole::from($member['role']),
                ]);
            }
        }

            // Check if user exists
            $existingUser = User::query()
                ->where('email', $member['email'])
                ->first();

            if ($existingUser) {
                // Attach existing user directly
                $household->users()->attach($existingUser->id, [
                    'role' => HouseholdRole::Member,
                    'joined_at' => now(),
                    'invited_by' => $owner->id,
                ]);
            } else {
                // Create invite for non-existing user
                $this->createHouseholdInvite->handle($household, [
                    'email' => $member['email'],
                    'invited_by' => $owner->id,
                    'role' => HouseholdRole::Member,
                ]);
            }
        }

        // 4. Update Owner Preferences
        $this->updatePreferences->handle($owner, [
            'default_household_id' => $household->id,
        ]);

        // 5. Mark onboarding as complete
        $household->update([
            'onboarding_completed_at' => now(),
        ]);

        return $household->fresh();
    });
}
```

**Frontend:**

- Poll backend or simulate client-side (Phase 1: simulate)
- Progress bar animation
- Auto-POST to complete endpoint on mount

**Key Features:**

- ✅ Uses existing CreateHouseholdInvite action
- ✅ Sends invites to non-existing members
- ✅ Attaches existing users directly
- ✅ Marks household as complete with timestamp

---

### Screen 9: Plan Preview ❌ (NEW)

**Route:** `GET /onboarding/preview/{household}`, `POST /onboarding/preview`  
**Controller:** `PreviewController@show`, `@store`  
**Page:** `resources/js/Pages/onboarding/preview.tsx`

**What happens:**

- User sees generated plan summary:
    - Total tasks count
    - Rooms count
    - Weekly minutes estimate
- Lists all rooms with their tasks (name, frequency, duration, assignee)
- Options:
    - "Looks good! Let's start 🎉" → Dashboard
    - "Edit plan manually" → Manual editing (Phase 2+, redirects to dashboard for now)

**Data Structure:**

```json
{
  "household": {...},
  "totalTasks": 24,
  "weeklyMinutes": 180,
  "rooms": [
    {
      "name": "Kitchen",
      "icon": "🍳",
      "tasks": [
        {
          "name": "Clean countertops",
          "frequency": "Daily",
          "duration": 10,
          "assignee": "Francisco"
        }
      ]
    }
  ]
}
```

---

### Screen 10: Dashboard ✅ (Exists)

**Route:** `GET /dashboard`  
**Page:** `resources/js/Pages/dashboard.tsx`  
**Status:** Exists, needs success message for first-time users

**What happens:**

- Celebrate completion 🎉
- Show "Day 1 of your streak starts now!" (or success toast)
- Display user's dashboard with generated tasks

**Enhancement:**

```typescript
// Check for onboarding-complete status in session
{status === 'onboarding-complete' && (
  <SuccessToast message="You're all set! Day 1 of your streak starts now! 🔥" />
)}
```

---

## Actions Inventory

### ✅ Existing Actions (Already Built)

1. `CreateUser` - Create user with hashed password
2. `UpdateUser` - Update user attributes
3. `DeleteUser` - Delete user account
4. `CreateUserPassword` - Reset password
5. `UpdateUserPassword` - Change password
6. `CreateHouseholdInvite` - Generate invite token
7. `AcceptHouseholdInvite` - Process invite acceptance
8. `CancelHouseholdInvite` - Cancel pending invite
9. `ResendHouseholdInvite` - Regenerate invite token

### ❌ Actions Needed for Onboarding (6 Total)

#### 1. CompleteOnboarding (CRITICAL)

**Purpose:** Completes onboarding by creating rooms, tasks, and sending invites

**File:** `app/Actions/CompleteOnboarding.php`

**Signature:**

```php
public function handle(Household $household): Household
```

**Logic:**

```php
public function handle(
    Household $household,
    CreateRooms $createRooms,
    GenerateScheduledTasksFromTemplates $generateTasks,
    UpdateUserPreferences $updatePreferences,
    CreateHouseholdInvite $createHouseholdInvite,
): Household {
    return DB::transaction(function () use (
        $household,
        $createRooms,
        $generateTasks,
        $updatePreferences,
        $createHouseholdInvite
    ) {
        $settings = $household->settings;

        // 1. Create Rooms
        $rooms = $createRooms->handle($household, $settings);

        // 2. Generate Tasks
        $generateTasks->handle($household, $rooms, $settings);

        // 3. Send Member Invites
        $owner = $household->owners()->first();
        $members = $settings['members'] ?? [];

        foreach ($members as $member) {
            // Skip owner (already attached in Step 1)
            if ($member['email'] === $owner->email) {
                continue;
            }

            $existingUser = User::query()
                ->where('email', $member['email'])
                ->first();

            if ($existingUser) {
                // Attach existing user directly with their specified role
                $household->users()->attach($existingUser->id, [
                    'role' => HouseholdRole::from($member['role']),
                    'joined_at' => now(),
                    'invited_by' => $owner->id,
                ]);
            } else {
                // Create invite for non-existing user with specified role
                $createHouseholdInvite->handle($household, [
                    'email' => $member['email'],
                    'invited_by' => $owner->id,
                    'role' => HouseholdRole::from($member['role']),
                ]);
            }
        }

        // 4. Update Owner Preferences
        $updatePreferences->handle($owner, [
            'default_household_id' => $household->id,
        ]);

        // 5. Mark as complete
        $household->update([
            'onboarding_completed_at' => now(),
        ]);

        return $household->fresh();
    });
}
```

**Dependencies (injected at method level):**

- CreateRooms
- GenerateScheduledTasksFromTemplates
- UpdateUserPreferences
- CreateHouseholdInvite (existing)

---

#### 2. CreateHousehold

**Purpose:** Create household with name, type, and settings

**File:** `app/Actions/CreateHousehold.php`

**Signature:**

```php
public function handle(array $attributes): Household
```

**Logic:**

```php
return Household::query()->create($attributes);
```

**Validation handled by:** CompleteOnboarding (receives validated session data)

---

#### 3. CreateRooms

**Purpose:** Bulk create rooms based on onboarding data

**File:** `app/Actions/CreateRooms.php`

**Signature:**

```php
/**
 * @return Collection<int, Room>
 */
public function handle(Household $household, array $onboardingData): Collection
```

**Logic:**

```php
$rooms = [];

// Standard rooms (always created)
$rooms[] = ['name' => 'Kitchen', 'icon' => '🍳', 'category' => RoomCategory::Kitchen];
$rooms[] = ['name' => 'Living Room', 'icon' => '🛋️', 'category' => RoomCategory::LivingRoom];
$rooms[] = ['name' => 'Laundry', 'icon' => '🧺', 'category' => RoomCategory::Laundry];

// Bedrooms
for ($i = 1; $i <= $onboardingData['bedrooms']; $i++) {
    $rooms[] = [
        'name' => $i === 1 ? 'Bedroom' : "Bedroom {$i}",
        'icon' => '🛏️',
        'category' => RoomCategory::Bedroom,
    ];
}

// Bathrooms
for ($i = 1; $i <= $onboardingData['bathrooms']; $i++) {
    $rooms[] = [
        'name' => $i === 1 ? 'Bathroom' : "Bathroom {$i}",
        'icon' => '🛁',
        'category' => RoomCategory::Bathroom,
    ];
}

// Pet area (if pets > 0)
$totalPets = array_sum($onboardingData['pets']);
if ($totalPets > 0) {
    $rooms[] = ['name' => 'Pet Care', 'icon' => '🐾', 'category' => RoomCategory::Pet];
}

return collect($rooms)->map(fn($room) =>
    $household->rooms()->create($room)
);
```

---

#### 4. GenerateScheduledTasksFromTemplates

**Purpose:** AI-powered task generation based on rooms, pets, and household type

**File:** `app/Actions/GenerateScheduledTasksFromTemplates.php`

**Signature:**

```php
/**
 * @param Collection<int, Room> $rooms
 * @return Collection<int, ScheduledTask>
 */
public function handle(Household $household, Collection $rooms, array $onboardingData): Collection
```

**Logic (Simplified for Phase 1):**

```php
// Get all task templates
$templates = TaskTemplate::query()->get();

// Filter by room categories
$roomCategories = $rooms->pluck('category')->unique();
$relevantTemplates = $templates->whereIn('room_category', $roomCategories);

// Add pet tasks if needed
$totalPets = array_sum($onboardingData['pets']);
if ($totalPets > 0) {
    $relevantTemplates = $relevantTemplates->merge(
        $templates->where('room_category', RoomCategory::Pet)
    );
}

// Create scheduled tasks
$tasks = [];
$members = $onboardingData['members'];
$memberIndex = 0;

foreach ($relevantTemplates as $template) {
    $room = $rooms->firstWhere('category', $template->room_category);

    if ($room) {
        // Round-robin assignment to members
        $assignedMember = $members[$memberIndex % count($members)];
        $memberIndex++;

        $tasks[] = $household->scheduledTasks()->create([
            'room_id' => $room->id,
            'name' => $template->name,
            'description' => $template->description,
            'frequency' => $template->frequency,
            'estimated_duration_minutes' => $template->estimated_duration_minutes,
            'assigned_to_name' => $assignedMember['name'],
        ]);
    }
}

return collect($tasks);
```

**Note:** Phase 1 uses simple template matching. Phase 3 will add actual AI logic.

---

#### 5. UpdateUserPreferences

**Purpose:** Create or update user preferences

**File:** `app/Actions/UpdateUserPreferences.php`

**Signature:**

```php
public function handle(User $user, array $preferences): UserPreference
```

**Logic:**

```php
return $user->preference()->updateOrCreate(
    ['user_id' => $user->id],
    $preferences
);
```

---

#### 6. DeleteIncompleteHousehold

**Purpose:** Cleanly delete incomplete household and all related data (for "Start Over")

**File:** `app/Actions/DeleteIncompleteHousehold.php`

**Signature:**

```php
public function handle(Household $household): void
```

**Logic:**

```php
public function handle(Household $household): void
{
    // Verify household is incomplete
    if ($household->onboarding_completed_at !== null) {
        throw new \InvalidArgumentException(
            'Cannot delete completed household via onboarding flow'
        );
    }

    DB::transaction(function () use ($household) {
        // 1. Delete scheduled tasks
        $household->scheduledTasks()->delete();

        // 2. Delete rooms
        $household->rooms()->delete();

        // 3. Detach users
        $household->users()->detach();

        // 4. Delete invites
        $household->invites()->delete();

        // 5. Delete household
        $household->delete();
    });
}
```

**Note:** Follows coding standard - no cascade constraints, explicit deletion in Action.

---

## Sprint Breakdown

### Overview

Total: **7 Sprints** for complete registration & onboarding MVP

| Sprint | Focus                                   | Duration | Status     |
| ------ | --------------------------------------- | -------- | ---------- |
| 1      | Foundation & Actions                    | 2-3 days | ⏳ Pending |
| 2      | Backend Controllers                     | 2-3 days | ⏳ Pending |
| 3      | Frontend Components                     | 1-2 days | ⏳ Pending |
| 4      | Frontend Pages (Steps 1-3)              | 2 days   | ⏳ Pending |
| 5      | Frontend Pages (Steps 4-5 + Generation) | 2 days   | ⏳ Pending |
| 6      | Preview & Integration                   | 1-2 days | ⏳ Pending |
| 7      | Polish & Testing                        | 1-2 days | ⏳ Pending |

**Total Estimated Time:** 11-16 days

---

### Sprint 1: Foundation & Actions

**Goal:** Build all Action classes needed for onboarding + migration

**Duration:** 2-3 days

**Deliverables:**

1. **Migration:** Add `onboarding_completed_at` timestamp to households table
2. **CreateHousehold** action + tests (sets `onboarding_completed_at: null`)
3. **CreateRooms** action + tests (bulk create logic)
4. **GenerateScheduledTasksFromTemplates** action + tests (AI logic)
5. **UpdateUserPreferences** action + tests
6. **CompleteOnboarding** action + tests (creates rooms/tasks, sends invites, marks complete)
7. **DeleteIncompleteHousehold** action + tests (clean deletion for "Start Over")

**Files Created:**

```
database/migrations/
└── [timestamp]_add_onboarding_completed_at_to_households_table.php

app/Actions/
├── CreateHousehold.php
├── CreateRooms.php
├── GenerateScheduledTasksFromTemplates.php
├── UpdateUserPreferences.php
├── CompleteOnboarding.php
└── DeleteIncompleteHousehold.php

tests/Unit/Actions/
├── CreateHouseholdTest.php
├── CreateRoomsTest.php
├── GenerateScheduledTasksFromTemplatesTest.php
├── UpdateUserPreferencesTest.php
├── CompleteOnboardingTest.php
└── DeleteIncompleteHouseholdTest.php
└── DeleteIncompleteHouseholdTest.php
```

**Success Criteria:**

- [ ] Migration runs successfully (`onboarding_completed_at` column added)
- [ ] All 6 actions pass unit tests
- [ ] CreateHousehold sets `onboarding_completed_at: null`
- [ ] CreateRooms correctly generates rooms based on bedroom/bathroom counts
- [ ] GenerateScheduledTasksFromTemplates filters templates by room category and assigns to members
- [ ] CompleteOnboarding sends invites to non-existing members
- [ ] CompleteOnboarding attaches existing members directly
- [ ] CompleteOnboarding marks household with `onboarding_completed_at: now()`
- [ ] DeleteIncompleteHousehold deletes all related data cleanly
- [ ] DeleteIncompleteHousehold throws exception for completed households
- [ ] `composer test` passes
- [ ] `composer test:lint` passes
- [ ] 100% test coverage maintained

**Testing Requirements:**

- Unit tests for each action
- Test edge cases (0 bedrooms, 0 pets, solo household)
- Test transaction rollback on failure
- Test member invite flow (existing vs non-existing users)
- Test deletion prevents completed households

---

### Sprint 2: Backend Controllers

**Goal:** Create 7 controllers (one per onboarding step) with routes and validation

**Duration:** 2-3 days

**Deliverables:**

1. **HouseholdTypeController** (create + store)
2. **RoomsController** (create + store)
3. **HomeTypeController** (create + store)
4. **PetsController** (create + store)
5. **MembersController** (create + store)
6. **CompleteController** (create + store)
7. **PreviewController** (show + store)
8. 5 Form Request classes for validation
9. Routes in `routes/web.php`

**Files Created:**

```
app/Http/Controllers/Onboarding/
├── HouseholdTypeController.php
├── RoomsController.php
├── HomeTypeController.php
├── PetsController.php
├── MembersController.php
├── CompleteController.php
└── PreviewController.php

app/Http/Requests/Onboarding/
├── StoreHouseholdTypeRequest.php
├── StoreRoomsRequest.php
├── StoreHomeTypeRequest.php
├── StorePetsRequest.php
└── StoreMembersRequest.php

tests/Feature/
├── HouseholdTypeControllerTest.php
├── RoomsControllerTest.php
├── HomeTypeControllerTest.php
├── PetsControllerTest.php
├── MembersControllerTest.php
├── CompleteControllerTest.php
└── PreviewControllerTest.php
```

**Routes Structure:**

```php
Route::middleware(['auth'])->prefix('onboarding')->name('onboarding.')->group(function (): void {
    Route::get('household-type', [HouseholdTypeController::class, 'create'])
        ->name('household-type.create');
    Route::post('household-type', [HouseholdTypeController::class, 'store'])
        ->name('household-type.store');

    Route::get('rooms', [RoomsController::class, 'create'])
        ->name('rooms.create');
    Route::post('rooms', [RoomsController::class, 'store'])
        ->name('rooms.store');

    Route::get('home-type', [HomeTypeController::class, 'create'])
        ->name('home-type.create');
    Route::post('home-type', [HomeTypeController::class, 'store'])
        ->name('home-type.store');

    Route::get('pets', [PetsController::class, 'create'])
        ->name('pets.create');
    Route::post('pets', [PetsController::class, 'store'])
        ->name('pets.store');

    Route::get('members', [MembersController::class, 'create'])
        ->name('members.create');
    Route::post('members', [MembersController::class, 'store'])
        ->name('members.store');

    Route::get('complete', [CompleteController::class, 'create'])
        ->name('complete.create');
    Route::post('complete', [CompleteController::class, 'store'])
        ->name('complete.store');

    Route::get('preview/{household}', [PreviewController::class, 'show'])
        ->name('preview');
    Route::post('preview', [PreviewController::class, 'store'])
        ->name('preview.store');
});
```

**Success Criteria:**

- [ ] All controllers return Inertia responses
- [ ] Session data persists between steps
- [ ] Validation catches invalid inputs
- [ ] Redirect chain works (Step 1 → 2 → 3 → 4 → 5 → Complete → Preview → Dashboard)
- [ ] CompleteController calls CompleteOnboarding action
- [ ] PreviewController loads household with rooms and tasks
- [ ] All feature tests pass

**Testing Requirements:**

- Feature test for each controller
- Test session persistence
- Test validation errors
- Test redirect guards (can't skip to step 3 without completing step 1)
- Test authorization (user must own household to view preview)

---

### Sprint 3: Frontend Components

**Goal:** Build 4 reusable components used across onboarding pages

**Duration:** 1-2 days

**Deliverables:**

1. **ProgressBar** - Horizontal progress bar (1 of 5)
2. **OptionCard** - Selection card with emoji, title, description
3. **CounterInput** - Numeric input with +/- buttons
4. **MemberInput** - Dynamic list of name inputs with add/remove

**Files Created:**

```
resources/js/Components/
├── ProgressBar.tsx
├── OptionCard.tsx
├── CounterInput.tsx
└── MemberInput.tsx

resources/js/Components/ProgressBar.stories.tsx (optional, if using Storybook)
resources/js/Components/OptionCard.stories.tsx (optional)
resources/js/Components/CounterInput.stories.tsx (optional)
resources/js/Components/MemberInput.stories.tsx (optional)
```

**Component Specs:**

#### ProgressBar

```typescript
interface ProgressBarProps {
    current: number;
    total: number;
}
```

Shows step progress with terracotta-500 active segments, stone-700 inactive.

#### OptionCard

```typescript
interface OptionCardProps {
    emoji?: string;
    icon?: React.ReactNode;
    title: string;
    description: string;
    selected: boolean;
    onClick: () => void;
}
```

Rounded-xl card with stone-800 background, terracotta-500 border when selected.

#### CounterInput

```typescript
interface CounterInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
}
```

Shows label, current value, and +/- buttons. Disables buttons at min/max.

#### MemberInput

```typescript
interface Member {
    name: string;
    email: string;
    role: string; // HouseholdRole enum value
    id: number;
}

interface MemberInputProps {
    members: Member[];
    onChange: (members: Member[]) => void;
    availableRoles: Array<{ value: string; label: string }>; // From backend
}
```

Dynamic list with:

- Name input field (required)
- Email input field (required)
- Role dropdown/select (Owner, Admin, Member, Cleaner, Property Manager)
- Add button (dashed border)
- Remove buttons (X icon, not available for first member)
- Numbered avatars

**Success Criteria:**

- [ ] All components match prototype styling exactly
- [ ] Components are fully typed with TypeScript
- [ ] Components are reusable and composable
- [ ] Components use Kasana design tokens (terracotta, sage, stone)
- [ ] Storybook stories created (optional but recommended)

**Reference:** `specs/plans/prototypes/kasana-registration.jsx` lines 96-233

---

### Sprint 4: Frontend Pages (Steps 1-3)

**Goal:** Build first 3 onboarding pages

**Duration:** 2 days

**Deliverables:**

1. **household-type.tsx** (Step 1)
2. **rooms.tsx** (Step 2)
3. **home-type.tsx** (Step 3)

**Files Created:**

```
resources/js/Pages/onboarding/
├── household-type.tsx
├── rooms.tsx
└── home-type.tsx
```

**Page Structure (All Similar):**

```typescript
// Example: household-type.tsx
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import ProgressBar from '@/Components/ProgressBar';
import OptionCard from '@/Components/OptionCard';
import Button from '@/Components/ui/button';
import storeHouseholdType from '@/actions/Onboarding/HouseholdTypeController/storeHouseholdType';

interface Props {
  step: number;
  totalSteps: number;
  previousSelection?: string;
}

export default function HouseholdType({ step, totalSteps, previousSelection }: Props) {
  const { data, setData, post, processing, errors } = useForm({
    household_type: previousSelection || '',
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();
    post(storeHouseholdType());
  };

  return (
    <>
      <Head title="Household Type" />

      <div className="min-h-screen flex flex-col p-6 bg-stone-950">
        {/* Header with back button */}
        {/* Progress bar */}
        <ProgressBar current={step} total={totalSteps} />

        {/* Title */}
        <h1 className="text-2xl font-bold text-stone-100">Who lives here?</h1>
        <p className="text-sm text-stone-400">We'll tailor the cleaning load accordingly</p>

        {/* Options */}
        <form onSubmit={submit}>
          <OptionCard
            emoji="🧑"
            title="Solo"
            description="Just me"
            selected={data.household_type === 'solo'}
            onClick={() => setData('household_type', 'solo')}
          />
          {/* More options... */}

          <Button type="submit" disabled={!data.household_type} loading={processing}>
            Continue →
          </Button>
        </form>
      </div>
    </>
  );
}
```

**Success Criteria:**

- [ ] All 3 pages render correctly
- [ ] Forms submit to correct routes
- [ ] Validation errors display properly
- [ ] Back navigation works
- [ ] Previous selections are restored from session
- [ ] Styling matches prototype exactly

---

### Sprint 5: Frontend Pages (Steps 4-5 + Generation)

**Goal:** Build remaining 3 onboarding pages

**Duration:** 2 days

**Deliverables:**

1. **pets.tsx** (Step 4)
2. **members.tsx** (Step 5)
3. **generating.tsx** (Loading screen)

**Files Created:**

```
resources/js/Pages/onboarding/
├── pets.tsx
├── members.tsx
└── generating.tsx
```

**Generating Page Specs:**

Shows animated loading with stages:

- "Analyzing your home..." 🏠
- "Creating task templates..." 📋
- "Optimizing schedule..." 📅
- "Assigning to members..." 👨‍👩‍👧
- "Finalizing your plan..." ✨

**Implementation (Phase 1):**

- Client-side simulation with progress bar
- Automatically POSTs to `/onboarding/complete` on mount
- Redirects to preview when complete

**Success Criteria:**

- [ ] pets.tsx uses CounterInput for all 4 pet types
- [ ] members.tsx uses MemberInput with user's name pre-filled
- [ ] generating.tsx shows animated progress bar
- [ ] generating.tsx triggers CompleteOnboarding action on mount
- [ ] Proper error handling if CompleteOnboarding fails

---

### Sprint 6: Preview & Integration

**Goal:** Build preview page and integrate entire flow

**Duration:** 1-2 days

**Deliverables:**

1. **preview.tsx** (Plan preview page)
2. Update **UserController@store** to redirect to onboarding
3. Update **dashboard.tsx** to show success message
4. E2E browser test for complete flow

**Files Created:**

```
resources/js/Pages/onboarding/
└── preview.tsx

tests/Browser/
└── OnboardingFlowTest.php
```

**Preview Page Specs:**

Shows:

- Summary stats (total tasks, rooms, weekly minutes)
- Room cards with task lists
- "Looks good! Let's start 🎉" button → Dashboard
- "Edit plan manually" button → Dashboard (for Phase 1)

**UserController Update:**

```php
// In UserController@store, change:
return redirect()->intended(route('dashboard', absolute: false));

// To:
return to_route('onboarding.household-type.create');
```

**Dashboard Update:**

```typescript
// In dashboard.tsx
{status === 'onboarding-complete' && (
  <SuccessToast>
    You're all set! Day 1 of your streak starts now! 🔥
  </SuccessToast>
)}
```

**E2E Test:**

```php
test('complete onboarding flow', function (): void {
    // 1. Register
    // 2. Complete 5 onboarding steps
    // 3. Verify household created
    // 4. Verify rooms created
    // 5. Verify tasks created
    // 6. Verify redirected to dashboard
});
```

**Success Criteria:**

- [ ] Preview shows all generated data correctly
- [ ] Registration redirects to onboarding
- [ ] Dashboard shows success message after onboarding
- [ ] E2E test passes for complete flow
- [ ] All edge cases handled (back navigation, refresh, etc.)

---

### Sprint 7: Polish & Testing

**Goal:** Final polish, comprehensive testing, bug fixes

**Duration:** 1-2 days

**Deliverables:**

1. Run full test suite (`composer test`)
2. Manual QA on all flows
3. Fix bugs and edge cases
4. Update documentation
5. Code cleanup and refactoring

**Testing Checklist:**

**Unit Tests:**

- [ ] All 5 Actions tested
- [ ] Edge cases covered (0 bedrooms, solo household, etc.)
- [ ] Transaction rollback tested

**Feature Tests:**

- [ ] All 7 controllers tested
- [ ] Session persistence tested
- [ ] Validation tested
- [ ] Authorization tested

**Browser Tests:**

- [ ] E2E onboarding flow tested
- [ ] Back navigation tested
- [ ] Form submission tested

**Manual QA:**

- [ ] Complete flow from registration to dashboard
- [ ] Try each household type
- [ ] Try different room counts
- [ ] Try with/without pets
- [ ] Try solo vs. multiple members
- [ ] Test error states
- [ ] Test back navigation
- [ ] Test page refresh during onboarding

**Code Quality:**

- [ ] `composer test:lint` passes
- [ ] `composer test` passes (all 474+ tests)
- [ ] No console errors in browser
- [ ] No TypeScript errors
- [ ] PHPStan level max passes
- [ ] Pint formatting passes

**Success Criteria:**

- [ ] 100% test coverage maintained
- [ ] All linters pass
- [ ] All manual QA scenarios pass
- [ ] No critical bugs
- [ ] Documentation updated

---

## File Structure

### Complete File Inventory for MVP

```
app/
├── Actions/
│   ├── CreateHousehold.php ❌ NEW (Sprint 1)
│   ├── CreateRooms.php ❌ NEW (Sprint 1)
│   ├── GenerateScheduledTasksFromTemplates.php ❌ NEW (Sprint 1)
│   ├── UpdateUserPreferences.php ❌ NEW (Sprint 1)
│   ├── CompleteOnboarding.php ❌ NEW (Sprint 1)
│   └── [Existing actions...] ✅
│
├── Http/
│   ├── Controllers/
│   │   ├── Onboarding/
│   │   │   ├── HouseholdTypeController.php ❌ NEW (Sprint 2)
│   │   │   ├── RoomsController.php ❌ NEW (Sprint 2)
│   │   │   ├── HomeTypeController.php ❌ NEW (Sprint 2)
│   │   │   ├── PetsController.php ❌ NEW (Sprint 2)
│   │   │   ├── MembersController.php ❌ NEW (Sprint 2)
│   │   │   ├── CompleteController.php ❌ NEW (Sprint 2)
│   │   │   └── PreviewController.php ❌ NEW (Sprint 2)
│   │   ├── UserController.php ✅ (needs redirect update)
│   │   └── [Other controllers...] ✅
│   │
│   └── Requests/
│       ├── Onboarding/
│       │   ├── StoreHouseholdTypeRequest.php ❌ NEW (Sprint 2)
│       │   ├── StoreRoomsRequest.php ❌ NEW (Sprint 2)
│       │   ├── StoreHomeTypeRequest.php ❌ NEW (Sprint 2)
│       │   ├── StorePetsRequest.php ❌ NEW (Sprint 2)
│       │   └── StoreMembersRequest.php ❌ NEW (Sprint 2)
│       └── [Other requests...] ✅
│
├── Models/
│   └── [All existing models] ✅
│
├── Enums/
│   └── [All existing enums] ✅
│
database/
├── migrations/
│   └── [timestamp]_update_households_settings_column.php ❌ NEW (Sprint 1, if needed)
│
resources/
├── js/
│   ├── Components/
│   │   ├── ProgressBar.tsx ❌ NEW (Sprint 3)
│   │   ├── OptionCard.tsx ❌ NEW (Sprint 3)
│   │   ├── CounterInput.tsx ❌ NEW (Sprint 3)
│   │   ├── MemberInput.tsx ❌ NEW (Sprint 3)
│   │   └── [Other components...] ✅
│   │
│   └── Pages/
│       ├── onboarding/
│       │   ├── household-type.tsx ❌ NEW (Sprint 4)
│       │   ├── rooms.tsx ❌ NEW (Sprint 4)
│       │   ├── home-type.tsx ❌ NEW (Sprint 4)
│       │   ├── pets.tsx ❌ NEW (Sprint 5)
│       │   ├── members.tsx ❌ NEW (Sprint 5)
│       │   ├── generating.tsx ❌ NEW (Sprint 5)
│       │   └── preview.tsx ❌ NEW (Sprint 6)
│       ├── user/
│       │   └── create.tsx ✅ (exists)
│       ├── dashboard.tsx ✅ (needs success message)
│       └── [Other pages...] ✅
│
routes/
└── web.php ✅ (needs onboarding routes added)

tests/
├── Unit/
│   └── Actions/
│       ├── CreateHouseholdTest.php ❌ NEW (Sprint 1)
│       ├── CreateRoomsTest.php ❌ NEW (Sprint 1)
│       ├── GenerateScheduledTasksFromTemplatesTest.php ❌ NEW (Sprint 1)
│       ├── UpdateUserPreferencesTest.php ❌ NEW (Sprint 1)
│       ├── CompleteOnboardingTest.php ❌ NEW (Sprint 1)
│       └── [Other action tests...] ✅
│
├── Feature/
│   ├── HouseholdTypeControllerTest.php ❌ NEW (Sprint 2)
│   ├── RoomsControllerTest.php ❌ NEW (Sprint 2)
│   ├── HomeTypeControllerTest.php ❌ NEW (Sprint 2)
│   ├── PetsControllerTest.php ❌ NEW (Sprint 2)
│   ├── MembersControllerTest.php ❌ NEW (Sprint 2)
│   ├── CompleteControllerTest.php ❌ NEW (Sprint 2)
│   ├── PreviewControllerTest.php ❌ NEW (Sprint 2)
│   └── [Other feature tests...] ✅
│
└── Browser/
    ├── OnboardingFlowTest.php ❌ NEW (Sprint 6)
    └── [Other browser tests...] ✅
```

**Summary:**

- **5 new Actions** (Sprint 1)
- **7 new Controllers** (Sprint 2)
- **5 new Form Requests** (Sprint 2)
- **4 new Components** (Sprint 3)
- **7 new Pages** (Sprint 4-6)
- **13 new Tests** (Sprints 1-6)
- **1 Route update** (Sprint 2)
- **1 Controller update** (Sprint 6)
- **1 Page update** (Sprint 6)

**Total New Files:** ~42 files

---

## Testing Strategy

### Unit Tests (Sprint 1)

**Goal:** Test all Action classes in isolation

**Files:**

- `CreateHouseholdTest.php`
- `CreateRoomsTest.php`
- `GenerateScheduledTasksFromTemplatesTest.php`
- `UpdateUserPreferencesTest.php`
- `CompleteOnboardingTest.php`

**Testing Pattern (from existing tests):**

```php
<?php

declare(strict_types=1);

use App\Actions\CreateHousehold;
use App\Enums\HouseholdType;
use App\Models\Household;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var CreateHousehold $action */
        $this->action = app(CreateHousehold::class);
    }
);

test('creates household with valid data',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'name' => 'Test Home',
            'type' => HouseholdType::Family,
            'settings' => [
                'home_type' => 'house',
                'pets' => ['dogs' => 1],
            ],
        ];

        $household = $this->action->handle($data);

        expect($household)
            ->toBeInstanceOf(Household::class)
            ->and($household->name)->toBe('Test Home')
            ->and($household->type)->toBe(HouseholdType::Family);
    }
);

test('stores settings as JSON',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'name' => 'Test Home',
            'type' => HouseholdType::Solo,
            'settings' => [
                'home_type' => 'apartment',
                'pets' => ['cats' => 2],
            ],
        ];

        $household = $this->action->handle($data);

        expect($household->settings)
            ->toBeArray()
            ->toHaveKey('home_type', 'apartment')
            ->toHaveKey('pets');
    }
);
```

**Test Coverage Requirements:**

- Happy path (valid data)
- Edge cases (0 bedrooms, 0 pets, solo household)
- Data validation (ensure data integrity)
- Transaction rollback (for CompleteOnboarding)

---

### Feature Tests (Sprint 2)

**Goal:** Test all controllers and routes

**Testing Pattern:**

```php
<?php

declare(strict_types=1);

use App\Models\User;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\get;
use function Pest\Laravel\post;

test('renders household type selection page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        actingAs($user);

        $response = get(route('onboarding.household-type.create'));

        $response->assertOk()
            ->assertInertia(fn($page) => $page
                ->component('onboarding/household-type')
                ->has('step')
                ->has('totalSteps')
            );
    }
);

test('stores household type in session',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        actingAs($user);

        $response = post(route('onboarding.household-type.store'), [
            'household_type' => 'family',
        ]);

        $response->assertRedirect(route('onboarding.rooms.create'));

        expect(session('onboarding.household_type'))->toBe('family');
    }
);

test('validates household type',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        actingAs($user);

        $response = post(route('onboarding.household-type.store'), [
            'household_type' => 'invalid',
        ]);

        $response->assertSessionHasErrors('household_type');
    }
);

test('redirects if missing previous step data',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        actingAs($user);

        // Try to access step 2 without completing step 1
        $response = get(route('onboarding.rooms.create'));

        $response->assertRedirect(route('onboarding.household-type.create'));
    }
);
```

**Test Coverage Requirements:**

- Page rendering
- Session storage
- Validation
- Redirect chain
- Authorization
- Error handling

---

### Browser Tests (Sprint 6)

**Goal:** E2E test for complete onboarding flow

**Testing Pattern:**

```php
<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\Room;
use App\Models\ScheduledTask;
use App\Models\User;
use function Pest\Laravel\get;

test('complete onboarding flow from registration to dashboard',
    /**
     * @throws Throwable
     */
    function (): void {
        // 1. Register
        $page = visit('/register');
        $page->type('name', 'Francisco');
        $page->type('email', 'francisco@example.com');
        $page->type('password', 'password123');
        $page->type('password_confirmation', 'password123');
        $page->press('Create account');

        // Should redirect to onboarding
        $page->assertRouteIs('onboarding.household-type.create');

        // 2. Select household type
        $page->click('Family');
        $page->press('Continue');

        // 3. Set room counts
        $page->assertRouteIs('onboarding.rooms.create');
        $page->clickButton('+', 2); // 2 bedrooms
        $page->press('Continue');

        // 4. Select home type
        $page->assertRouteIs('onboarding.home-type.create');
        $page->click('House');
        $page->press('Continue');

        // 5. Set pet counts
        $page->assertRouteIs('onboarding.pets.create');
        $page->clickButton('+'); // 1 dog
        $page->press('Continue');

        // 6. Add members
        $page->assertRouteIs('onboarding.members.create');
        $page->clickButton('Add household member');
        $page->type('members.1.name', 'Maria');
        $page->press('Generate My Plan');

        // 7. Generating screen
        $page->assertRouteIs('onboarding.complete.create');
        $page->waitForRoute('onboarding.preview');

        // 8. Preview
        $page->assertSee('Your cleaning plan');
        $page->assertSee('Kitchen');
        $page->assertSee('Bedroom');
        $page->press('Looks good! Let\'s start');

        // 9. Dashboard
        $page->assertRouteIs('dashboard');
        $page->assertSee('Day 1 of your streak starts now!');

        // Verify database
        /** @var User $user */
        $user = User::query()->where('email', 'francisco@example.com')->first();

        expect($user)->not()->toBeNull();

        /** @var Household $household */
        $household = $user->households->first();

        expect($household)->not()->toBeNull()
            ->and($household->type->value)->toBe('family')
            ->and($household->rooms)->toHaveCount(5) // Kitchen, Living, Laundry, 2 Bedrooms
            ->and($household->scheduledTasks)->not()->toBeEmpty();
    }
);
```

**Test Coverage Requirements:**

- Complete flow from registration to dashboard
- Verify household created with correct data
- Verify rooms created based on input
- Verify tasks generated
- Verify user preferences set

---

## Finalized Decisions

### ✅ All Critical Decisions Made (Ready for Implementation)

#### 1. Email Verification Enforcement

**Question:** Should onboarding routes require `verified` middleware or just `auth`?

**Options:**

- **A) Just `auth`** (recommended for Phase 1)
    - ✅ Reduces friction
    - ✅ Faster onboarding
    - ⚠️ Users can complete onboarding without verifying email
    - 💡 Show reminder on dashboard to verify email

- **B) `auth` + `verified`**
    - ✅ Ensures verified emails only
    - ⚠️ Adds friction (must check email during onboarding)
    - ⚠️ May lose users who don't verify immediately

**✅ DECISION CONFIRMED:** **Option A** - Use `auth` only for Phase 1. Show verification reminder on dashboard.

---

#### 2. Home Type Storage

**Question:** How to store `home_type` (apartment/house/studio/townhouse)?

**Options:**

- **A) Household `settings` JSON column** (recommended)
    - ✅ No migration needed
    - ✅ Flexible for future additions
    - ✅ Easy to query: `$household->settings['home_type']`
    - ⚠️ Can't use database-level constraints

- **B) Add `home_type` enum column to `households` table**
    - ✅ Type-safe with enum
    - ✅ Database-level validation
    - ⚠️ Requires migration
    - ⚠️ Less flexible for future changes

**✅ DECISION CONFIRMED:** **Option A** - Use `settings` JSON column for flexibility.

**Implementation:**

```php
// In CompleteOnboarding action
$household = $this->createHousehold->handle([
    'name' => "{$user->name}'s Home",
    'type' => $onboardingData['household_type'],
    'settings' => [
        'home_type' => $onboardingData['home_type'],
        'pets' => $onboardingData['pets'],
    ],
]);
```

---

#### 3. Pet Storage

**Question:** How to store pet counts?

**Options:**

- **A) Household `settings` JSON** (recommended)
    - ✅ Consistent with home_type
    - ✅ No additional columns needed
    - ✅ Easy to add more pet types later

- **B) Separate `pets` table with pivot**
    - ⚠️ Overkill for simple counts
    - ⚠️ More complex queries

**✅ DECISION CONFIRMED:** **Option A** - Store in `settings` JSON.

**Implementation:**

```php
$household->settings = [
    'home_type' => 'house',
    'pets' => [
        'dogs' => 1,
        'cats' => 0,
        'birds' => 0,
        'other' => 0,
    ],
];
```

---

#### 4. AI Generation Approach

**Question:** Real backend processing or simulated loading?

**Options:**

- **A) Simulate client-side** (recommended for Phase 1)
    - ✅ Faster implementation
    - ✅ No queue/job infrastructure needed
    - ✅ Still uses CompleteOnboarding action on backend
    - ⚠️ Loading is cosmetic only

- **B) Real async job with Laravel Queue**
    - ✅ More realistic for complex AI logic
    - ⚠️ Requires queue setup, worker, job infrastructure
    - ⚠️ Polling mechanism needed
    - ⚠️ More complex error handling

**✅ DECISION CONFIRMED:** **Option A** for Phase 1. The "generating" screen shows animated progress while backend processes synchronously. Upgrade to real jobs in Phase 3 when adding actual AI.

**Implementation:**

```typescript
// In generating.tsx
useEffect(() => {
    // Show loading animation for 3-5 seconds
    setTimeout(async () => {
        // POST to complete endpoint
        await router.post(route('onboarding.complete.store'));
    }, 3000);
}, []);
```

---

#### 5. Member Handling

**Question:** What to do with member names during onboarding?

**Options:**

- **A) Collect names only, use for task assignment**
    - ✅ Simpler onboarding
    - ✅ No email requirement
    - ✅ Users can invite later from dashboard
    - ⚠️ Members aren't real users yet

- **B) Collect names AND emails, send invites during onboarding** ⭐ CHOSEN
    - ✅ Members become real users immediately (if they exist)
    - ✅ Invites sent automatically to non-existing members
    - ✅ No need for separate "invite members" feature
    - ✅ Tasks assigned to actual user accounts (when accepted)

**✅ DECISION CONFIRMED:** **Option B** - Collect names AND emails AND roles. During completion:

- Check if user with email exists → attach directly to household with specified role
- If user doesn't exist → create HouseholdInvite (using existing action) with role
- Invites are ONLY sent AFTER onboarding is completed
- Tasks initially assigned by name

**Implementation:**

```php
// In GenerateScheduledTasksFromTemplates
$members = $onboardingData['members']; // [{'name': 'Francisco', 'id': 1}, ...]
$memberIndex = 0;

foreach ($relevantTemplates as $template) {
    $assignedMember = $members[$memberIndex % count($members)];

    $task = $household->scheduledTasks()->create([
        'room_id' => $room->id,
        'name' => $template->name,
        'assigned_to_name' => $assignedMember['name'], // Just a string
        // ... other fields
    ]);

    $memberIndex++;
}
```

---

#### 6. Session Guard

**Question:** Should we prevent users with households from re-accessing onboarding?

**Options:**

- **A) Yes, redirect to dashboard** (recommended)
    - ✅ Prevents duplicate households
    - ✅ Better UX
    - ⚠️ Requires middleware or controller check

- **B) No, allow re-entry**
    - ⚠️ User could create multiple households
    - ⚠️ Confusing UX

**Recommendation:** **Option A** - Add check in first onboarding controller.

**Implementation:**

```php
// In HouseholdTypeController@create
public function create(Request $request, #[CurrentUser] User $user): Response
{
    // Check if user already has a household
    if ($user->households()->exists()) {
        return redirect()->route('dashboard');
    }

    return Inertia::render('onboarding/household-type', [
        'step' => 1,
        'totalSteps' => 5,
        'previousSelection' => $request->session()->get('onboarding.household_type'),
    ]);
}
```

---

#### 7. Back Navigation

**Question:** Can users go back to previous onboarding steps?

**Options:**

- **A) Yes, allow back navigation** (recommended)
    - ✅ Better UX
    - ✅ Users can fix mistakes
    - ✅ Session preserves data

- **B) No, forward-only**
    - ⚠️ Poor UX if user makes mistake
    - ⚠️ Would need "Start over" functionality

**Recommendation:** **Option A** - Allow back navigation. Session preserves all data.

**Implementation:**

```typescript
// In all onboarding pages
<button onClick={() => router.visit(route('onboarding.previous-step.create'))}>
  ← Back
</button>
```

---

#### 8. Skip Steps

**Question:** Can users skip optional steps (pets, members)?

**Options:**

- **A) Allow skip with defaults** (recommended)
    - ✅ Faster onboarding
    - ✅ Less friction
    - ✅ Can add later from dashboard
    - Default: 0 pets, 1 member (user's name)

- **B) Force completion**
    - ⚠️ More friction
    - ⚠️ Not necessary for MVP

**Recommendation:** **Option A** - Allow skip. Default 0 pets, minimum 1 member.

**Implementation:**

```php
// In PetsController@store
public function store(StorePetsRequest $request): RedirectResponse
{
    $pets = [
        'dogs' => $request->integer('dogs', 0),
        'cats' => $request->integer('cats', 0),
        'birds' => $request->integer('birds', 0),
        'other' => $request->integer('other', 0),
    ];

    $request->session()->put('onboarding.pets', $pets);

    return to_route('onboarding.members.create');
}
```

---

#### 9. Social Auth

**Question:** Implement Google/Apple sign-in in Phase 1?

**Options:**

- **A) No, defer to Phase 2+** (recommended)
    - ✅ Faster MVP
    - ✅ Focus on core flow
    - ✅ Can add later without breaking existing flow

- **B) Yes, implement now**
    - ⚠️ Requires OAuth setup
    - ⚠️ More testing
    - ⚠️ Delays MVP

**Recommendation:** **Option A** - Show disabled buttons in UI for Phase 1, implement in Phase 2.

**Implementation:**

```typescript
// In user/create.tsx
<Button disabled variant="secondary">
  Continue with Google (Coming Soon)
</Button>
```

---

#### 10. Preview Edit

**Question:** Should "Edit plan manually" button work in Phase 1?

**Options:**

- **A) No, redirect to dashboard** (recommended)
    - ✅ Faster MVP
    - ✅ Manual editing is Phase 2 feature

- **B) Yes, implement manual editing**
    - ⚠️ Complex UI needed
    - ⚠️ Delays MVP

**Recommendation:** **Option A** - Redirect to dashboard with message "You can customize tasks from the dashboard".

**Implementation:**

```typescript
// In preview.tsx
<button onClick={() => router.visit(route('dashboard'))}>
  Edit plan manually
</button>
```

---

### Decisions Summary Table

| #   | Question           | Recommendation               | Phase |
| --- | ------------------ | ---------------------------- | ----- |
| 1   | Email verification | `auth` only (not `verified`) | 1     |
| 2   | Home type storage  | `settings` JSON column       | 1     |
| 3   | Pet storage        | `settings` JSON column       | 1     |
| 4   | AI generation      | Simulate client-side         | 1     |
| 5   | Member handling    | Collect names only           | 1     |
| 6   | Session guard      | Redirect if has household    | 1     |
| 7   | Back navigation    | Allow back navigation        | 1     |
| 8   | Skip steps         | Allow skip with defaults     | 1     |
| 9   | Social auth        | Defer to Phase 2+            | 2+    |
| 10  | Preview edit       | Redirect to dashboard        | 2+    |

---

## Next Steps

### Immediate Actions

1. **Review this plan** and confirm all decisions
2. **Create feature branch** from `main`: `feature/registration-onboarding`
3. **Start Sprint 1** - Build Action classes
4. **Run tests** after each action is complete
5. **Commit frequently** with clear messages

### Branch Strategy

```bash
# Create feature branch
git checkout main
git pull origin main
git checkout -b feature/registration-onboarding

# After Sprint 1 complete (Actions)
git add .
git commit -m "feat: add onboarding actions (Sprint 1)"
git push -u origin feature/registration-onboarding

# After Sprint 2 complete (Controllers)
git add .
git commit -m "feat: add onboarding controllers and routes (Sprint 2)"
git push

# Continue for each sprint...

# When all sprints complete
# Create PR: feature/registration-onboarding → main
```

### Success Criteria for MVP

- [ ] User can register and complete onboarding in < 3 minutes
- [ ] Household is created with correct type and settings
- [ ] Rooms are generated based on user input
- [ ] Tasks are assigned from templates
- [ ] User preferences are set (default household)
- [ ] Preview shows all generated data
- [ ] Dashboard shows success message
- [ ] All tests pass (100% coverage maintained)
- [ ] No critical bugs

---

## References

### Prototypes

- `specs/plans/prototypes/kasana-registration.jsx` - Complete registration flow (1085 lines)
- `specs/plans/prototypes/kasana-prototype.jsx` - Main app with task management (559 lines)

### Design System

- `specs/plans/design-system.md` - Complete design token system
- `specs/plans/IMPLEMENTATION_STATUS.md` - Component build progress

### Existing Codebase

- `app/Models/` - All 8 models (User, Household, Room, etc.)
- `app/Enums/` - All 7 enums (HouseholdType, HouseholdRole, etc.)
- `app/Queries/` - All 5 Query Classes
- `database/seeders/TaskTemplateSeeder.php` - 36 pre-seeded tasks

### Coding Standards

- `.ai/` directory - Project-specific guidelines
- `AGENTS.md` - Laravel Boost guidelines

---

**End of Plan**

**Ready for implementation!** 🚀
