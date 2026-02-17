# Onboarding Rooms Step

## Flow

```
Start → Name → Home Type → Rooms (step 3 of 4) → Household Type (step 4 of 4) → done
```

## PR 1 — Model, Migration & Factory ✅

**Branch:** `feature/onboarding-rooms-model` — **PR #12**

- `household_onboarding_rooms` migration (uuid PK, jsonb `rooms`, unique FK to `household_onboardings`)
- `HouseholdOnboardingRooms` model with `rooms` cast to array, uuid, immutable timestamps, `belongsTo(HouseholdOnboarding)`
- `HouseholdOnboardingRoomsFactory` with `minimal()` and `large()` states
- `rooms()` hasOne relationship added to `HouseholdOnboarding`
- 9 unit tests: casts, relationships, uuid, factory states, toArray field order

---

## PR 2 — Enum + Action + Form Request

**Branch:** `feature/onboarding-rooms-action` — fresh from main after PR 1 merged

### `HouseholdOnboardingStep` enum

- Insert `Rooms` case between `Home` and `Type`
- `Home->next()` returns `Rooms`
- `Rooms->next()` returns `Type`
- Update `HouseholdOnboardingStepTest`: add `Rooms` case, verify `next()`/`previous()`, verify `Type` is still `isLast()`

### `SaveHouseholdOnboardingRooms` action

- `updateOrCreate` on `HouseholdOnboardingRooms` (idempotent)
- Advances step to `Rooms` via `UpdateHouseholdOnboardingStep`
- Wrapped in `DB::transaction`
- `SaveHouseholdOnboardingRoomsTest`: saves rooms, advances step, is idempotent

### `StoreRoomsRequest` form request

- `rooms` — required array
- `rooms.*.category` — required int, valid `RoomCategory` value
- `rooms.*.name` — required string
- `rooms.*.quantity` — required int, 0–10

---

## PR 3 — Controller + Routes + Wayfinder

**Branch:** `feature/onboarding-rooms-controller` — fresh from main after PR 2 merged

### `HouseholdOnboardingRoomsController`

- `create` — passes `rooms` prop (pre-filled if going back) + room catalogue (defaults + presets)
- `store` — validates via `StoreRoomsRequest`, calls `SaveHouseholdOnboardingRooms`, redirects to `Rooms->next()->url($onboarding)` (household-type step)

### Routes

```php
Route::get('/household/{householdOnboarding}/rooms',  [..., 'create'])->name('rooms.create');
Route::post('/household/{householdOnboarding}/rooms', [..., 'store']) ->name('rooms.store');
```

### Wayfinder

- Run `php artisan wayfinder:generate` after adding routes

### `HouseholdOnboardingRoomsControllerTest`

- Unauthenticated redirects to login
- `create` renders correct Inertia component with `rooms` and catalogue props
- `create` pre-fills saved rooms when going back
- `store` validates rooms array
- `store` saves and redirects to household-type step
- `store` is idempotent (re-submitting updates, doesn't duplicate)

---

## PR 4 — React Page

**Branch:** `feature/onboarding-rooms-page` — fresh from main after PR 3 merged

**File:** `resources/js/pages/household-onboarding-rooms/create.tsx`

### UI

```
[Progress bar — step 3 of 4]
"How many rooms does your home have?"

─── Your rooms ──────────────────────
  🛋️ Living Room     [−] 1 [+]
  🍳 Kitchen         [−] 1 [+]
  🚿 Bathroom        [−] 1 [+]
  🛏️ Bedroom         [−] 1 [+]

─── Add more spaces ─────────────────
  [🚗 Garage]  [🌿 Balcony]  [🏠 Office]
  [🌳 Garden]  [🏊 Pool]     [🐾 Pet Room]
  [🍽️ Dining Room]  [📦 Storage] ...

[Continue →]
```

### Behaviour

- Default rooms (Living Room, Kitchen, Bathroom, Bedroom) always shown at quantity 1
- Quantity counter: min 0 (removes row), max 10
- Extra presets shown as chips — tap to add at quantity 1
- State managed locally in React, submitted as JSON array on POST
- Uses `HouseholdCreationLayout` with `currentStep={3}` `totalSteps={4}`
- Back button → home-type step (Wayfinder route)
- Inertia `<Form>` with `disableWhileProcessing`
