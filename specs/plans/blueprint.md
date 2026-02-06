# Kasana — Project Blueprint v3 (Property Management Edition)

## Overview

Kasana is a household operations management platform that helps individuals, families, and property managers organize cleaning schedules, chores, and property maintenance. It serves both personal households and professional property management needs (vacation homes, short-term rentals).

**Domain:** kasana.app

**Target audience:**

- **Primary:** Singles, couples, families, roommates — anyone managing a shared or solo living space
- **Secondary:** Property managers, vacation home owners, Airbnb/VRBO hosts, professional cleaners

**Monetization (post-MVP):** Third-party marketplace — professional cleaners, property management services, cleaning products, smart home integrations. Prove value first, monetize later.

**Future expansion:**

- Meal planning module (Phase 2+)
- Native desktop/mobile apps (NativePHP)
- IoT device integrations
- Booking platform integration (Airbnb, VRBO, Booking.com)

---

## Tech Stack

### Current Stack

| Layer        | Technology        | Version |
| ------------ | ----------------- | ------- |
| Backend      | Laravel           | 12      |
| Auth         | Laravel Fortify   | 1.x     |
| Frontend     | Inertia.js        | v2      |
| UI Framework | React             | 19      |
| Type Safety  | TypeScript        | Latest  |
| Routing      | Laravel Wayfinder | 0.x     |
| Styling      | Tailwind CSS      | v4      |
| Testing      | Pest              | v4      |
| Code Quality | Laravel Pint      | 1.x     |
| Deployment   | Laravel Cloud     | Planned |

### Future Considerations

| Layer       | Technology                 | Status             |
| ----------- | -------------------------- | ------------------ |
| AI          | Laravel AI SDK + Anthropic | Phase 6            |
| Admin Panel | Filament 4                 | Phase 7 (optional) |
| Native Apps | NativePHP                  | Post-launch        |

---

## Coding Standards

### Action Classes

- All action classes are `final readonly`
- Single responsibility with `handle()` method (NOT `execute()`)
- Inject dependencies via constructor using `private` properties
- Wrap complex operations in `DB::transaction()` within actions
- Create with: `php artisan make:action "{name}" --no-interaction`

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Facades\DB;

final readonly class CreateFavorite
{
    public function __construct(private FavoriteService $favorites) {}

    public function handle(User $user, string $favorite): bool
    {
        return DB::transaction(function () use ($user, $favorite) {
            return $this->favorites->add($user, $favorite);
        });
    }
}
```

### Enums

- PHP int-backed enums for all status/type fields
- Use `HasTranslations` trait for internationalization support
- Database stores as `integer` (NOT `unsignedTinyInteger`)
- Cast in model using enum class
- Translation keys: `enums.{enum_name}.{int_value}`

### Migrations

**CRITICAL RULES:**

- **ALWAYS use `uuid('id')->primary()`** (NOT `id()`)
- **Column order:** `uuid('id')->primary()` first, `timestamps()` second, then all other columns
- **NO `down()` methods** — remove entirely (violates project policy)
- **NO default values** — handle in application layer (Model `$attributes`, Actions, Data Objects)
- **NO cascade deletes** — handle in application layer using Actions/Observers
- **Foreign keys:** Use `foreignIdFor(Model::class)->constrained()`
- **Custom FK names:** `foreignIdFor(User::class, 'invited_by')->constrained('users')`
- **NO `after()` clause** — breaks PostgreSQL compatibility
- **NO database enum types** — use integers with PHP enums

```php
<?php

declare(strict_types=1);

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('example', function (Blueprint $table): void {
            $table->uuid('id')->primary();        // ✅ First
            $table->timestamps();                  // ✅ Second
            $table->string('name');                // ✅ Then other columns
            $table->integer('status');             // ✅ Integer for enum
            $table->foreignIdFor(User::class)->constrained();  // ✅ NOT foreignId()
        });
    }
    // ✅ NO down() method
};
```

### Models

- All models are `final` (NOT `abstract` or extensible)
- **ALWAYS use `HasUuids` trait** for UUID primary keys
- **ALWAYS cast all attributes** using `casts()` method (NOT `$casts` property)
- Models are unguarded by default (no `$fillable` needed)
- Use immutable datetimes: `'created_at' => 'immutable_datetime'`
- **NO scopes** — use Query Classes pattern instead (see below)
- Proper relationship return type hints with PHPDoc generics

```php
<?php

declare(strict_types=1);

namespace App\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

/**
 * @property string $id
 * @property string $name
 * @property CarbonImmutable $created_at
 */
final class Example extends Model
{
    use HasUuids;  // ✅ ALWAYS for UUID primary keys

    public function casts(): array  // ✅ Method, not $casts property
    {
        return [
            'id' => 'string',
            'name' => 'string',
            'created_at' => 'immutable_datetime',
        ];
    }

    // ✅ NO scopes — use Query Classes instead
}
```

### Query Classes (Anti-Scopes Pattern)

Kasana uses **Query Classes** instead of Laravel scopes for all reusable query logic.

**Why Query Classes over Scopes:**

- ❌ **Scopes:** Hard to discover (`scopeActive()` called as `->active()`), requires database for testing
- ✅ **Query Classes:** Clear method signatures, testable without database, centralized location

**Rules:**

- All read operations go through Query classes
- Location: `app/Queries/`
- Use `__invoke(): self` for initialization with `return clone $this;`
- Fluent interface: methods return `$this` for chaining
- Explicit `builder()`, `first()`, `get()` methods
- Inject Query classes into Actions for reusability

See "Query Classes Pattern" section below for full implementation details.

### Translations

- All user-facing strings use `__()` helper
- Translation keys use numeric enum values as array keys
- Organized by feature in `lang/{locale}/` files
- Support both `en` and `pt` from day one

```php
// lang/en/enums.php
return [
    'household_type' => [
        1 => 'Solo',        // ✅ Numeric keys matching enum values
        2 => 'Couple',
        // ...
    ],
];
```

---

## Enums

All enums in Kasana are int-backed and use the `HasTranslations` trait for internationalization.

### HouseholdType (6 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum HouseholdType: int
{
    use HasTranslations;

    case Solo = 1;
    case Couple = 2;
    case Family = 3;
    case Roommates = 4;
    case Vacation = 5;           // For vacation homes
    case ShortTermRental = 6;    // For Airbnb/VRBO properties
}
```

**Translation key:** `enums.household_type.{value}`

### HouseholdRole (5 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum HouseholdRole: int
{
    use HasTranslations;

    case Owner = 1;
    case Admin = 2;
    case Member = 3;
    case Cleaner = 4;           // Professional cleaner access
    case PropertyManager = 5;    // Manages multiple properties

    public function canViewTasks(): bool
    {
        return true; // All roles can view tasks
    }

    public function canCompleteTasks(): bool
    {
        return true; // All roles can complete tasks
    }

    public function canCreateTasks(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canAssignTasks(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canManageMembers(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canManageTasks(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canInviteMembers(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canDeleteHousehold(): bool
    {
        return $this === self::Owner;
    }

    public function canManageSettings(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canViewReports(): bool
    {
        return true; // All roles can view reports
    }

    public function canAddNotes(): bool
    {
        return true; // All roles can add notes/photos to tasks
    }
}
```

**Translation key:** `enums.household_role.{value}`

### TaskFrequency (9 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum TaskFrequency: int
{
    use HasTranslations;

    case Daily = 1;
    case EveryOtherDay = 2;
    case TwiceWeekly = 3;
    case Weekly = 4;
    case Biweekly = 5;
    case Monthly = 6;
    case Quarterly = 7;
    case Yearly = 8;
    case Custom = 9;  // Uses RecurrenceRule for complex patterns

    public function getDaysInterval(): ?int
    {
        return match ($this) {
            self::Daily => 1,
            self::EveryOtherDay => 2,
            self::TwiceWeekly => 3,
            self::Weekly => 7,
            self::Biweekly => 14,
            self::Monthly => 30,
            self::Quarterly => 90,
            self::Yearly => 365,
            self::Custom => null, // Calculated from RecurrenceRule
        };
    }
}
```

**Note:** When `TaskFrequency::Custom`, use `RecurrenceRule` value object for advanced scheduling (iCal RRULE format). See "Advanced Patterns" section.

**Translation key:** `enums.task_frequency.{value}`

### RoomCategory (9 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum RoomCategory: int
{
    use HasTranslations;

    case Kitchen = 1;
    case Bathroom = 2;
    case Bedroom = 3;
    case LivingRoom = 4;
    case Laundry = 5;
    case General = 6;
    case Outdoor = 7;
    case Pet = 8;
    case Balcony = 9;
}
```

**Translation key:** `enums.room_category.{value}`

### TaskCategory (16 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum TaskCategory: int
{
    use HasTranslations;

    // Personal household categories
    case Cleaning = 1;
    case Organizing = 2;
    case Maintenance = 3;
    case Pet = 4;
    case Shopping = 5;
    case Cooking = 6;
    case Laundry = 7;
    case Trash = 8;
    case Gardening = 9;
    case Childcare = 10;
    case Bills = 11;
    case General = 12;

    // Property management categories
    case GuestTurnover = 13;      // Full cleaning between guests
    case PreArrival = 14;          // Setup before guest check-in
    case PostDeparture = 15;       // Inspection after checkout
    case InventoryCheck = 16;      // Supplies and amenities audit
}
```

**Translation key:** `enums.task_category.{value}`

### TaskTriggerEvent (7 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum TaskTriggerEvent: int
{
    use HasTranslations;

    case Manual = 1;              // Manually scheduled
    case GuestCheckout = 2;       // Triggered when guest checks out
    case GuestCheckin = 3;        // Triggered before guest arrival
    case PropertyVacant = 4;      // When property becomes vacant
    case PropertyOccupied = 5;    // When property is occupied
    case SeasonStart = 6;         // Beginning of season
    case SeasonEnd = 7;           // End of season
}
```

**Translation key:** `enums.task_trigger_event.{value}`

### InviteStatus (4 cases)

```php
<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum InviteStatus: int
{
    use HasTranslations;

    case Pending = 1;
    case Accepted = 2;
    case Expired = 3;
    case Cancelled = 4;
}
```

**Translation key:** `enums.invite_status.{value}`

---

## Migrations

### ✅ COMPLETED MIGRATIONS

#### `households`

```php
<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('households', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->string('name');
            $table->integer('type'); // HouseholdType enum
            $table->string('address')->nullable();
            $table->json('settings')->nullable();
        });
    }
};
```

#### `household_user` (pivot)

```php
<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('household_user', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignUuid('user_id')->constrained();
            $table->foreignUuid('household_id')->constrained();
            $table->integer('role'); // HouseholdRole enum
            $table->timestamp('joined_at');
            $table->foreignUuid('invited_by')->nullable()->constrained('users');

            $table->unique(['user_id', 'household_id']);
        });
    }
};
```

#### `user_preferences`

```php
<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_preferences', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(User::class)->constrained();
            $table->string('locale', 5);
            $table->string('timezone', 50);
            $table->json('notification_preferences');
            $table->foreignIdFor(Household::class, 'default_household_id')
                ->nullable()
                ->constrained('households');

            $table->unique('user_id');
        });
    }
};
```

### ❌ TODO MIGRATIONS

#### `household_invites`

```php
<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('household_invites', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(Household::class)->constrained();
            $table->foreignIdFor(User::class, 'invited_by')->constrained('users');
            $table->string('email');
            $table->string('token')->unique();
            $table->integer('role'); // HouseholdRole enum
            $table->integer('status'); // InviteStatus enum
            $table->timestamp('accepted_at')->nullable();
            $table->timestamp('expires_at');
        });
    }
};
```

#### `rooms`

```php
<?php

declare(strict_types=1);

use App\Models\Household;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(Household::class)->constrained();
            $table->string('name');
            $table->string('icon')->nullable();
            $table->integer('sort_order');
        });
    }
};
```

#### `task_templates`

```php
<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('task_templates', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->integer('suggested_frequency'); // TaskFrequency enum
            $table->integer('estimated_minutes')->nullable();
            $table->integer('room_category')->nullable(); // RoomCategory enum
            $table->integer('task_category')->nullable(); // TaskCategory enum
            $table->boolean('is_active');
        });
    }
};
```

#### `scheduled_tasks`

```php
<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\Room;
use App\Models\TaskTemplate;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('scheduled_tasks', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(Household::class)->constrained();
            $table->foreignIdFor(Room::class)->nullable()->constrained();
            $table->foreignIdFor(TaskTemplate::class)->nullable()->constrained();
            $table->foreignIdFor(User::class, 'assigned_to')->nullable()->constrained('users');
            $table->string('name');
            $table->text('description')->nullable();
            $table->integer('frequency'); // TaskFrequency enum
            $table->string('recurrence_rule')->nullable(); // iCal RRULE for Custom frequency
            $table->integer('estimated_minutes')->nullable();
            $table->date('next_due_at');
            $table->date('last_completed_at')->nullable();
            $table->boolean('rotation_enabled');
            $table->json('rotation_members')->nullable();
            $table->integer('rotation_index');
            $table->integer('trigger_event')->nullable(); // TaskTriggerEvent enum
            $table->boolean('is_active');
        });
    }
};
```

#### `task_completions`

```php
<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\ScheduledTask;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('task_completions', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->timestamps();
            $table->foreignIdFor(ScheduledTask::class)->constrained();
            $table->foreignIdFor(User::class, 'completed_by')->constrained('users');
            $table->foreignIdFor(Household::class)->constrained();
            $table->text('notes')->nullable();
            $table->integer('rating')->nullable();
            $table->timestamp('completed_at');
        });
    }
};
```

---

## Models

### ✅ COMPLETED MODELS

#### User

```php
<?php

declare(strict_types=1);

namespace App\Models;

use Carbon\CarbonImmutable;
use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;

/**
 * @property string $id
 * @property string $name
 * @property string $email
 * @property CarbonImmutable|null $email_verified_at
 * @property string $password
 * @property string|null $remember_token
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property CarbonImmutable|null $two_factor_confirmed_at
 * @property CarbonImmutable $created_at
 * @property CarbonImmutable $updated_at
 */
final class User extends Authenticatable implements MustVerifyEmail
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, HasUuids, Notifiable, TwoFactorAuthenticatable;

    /** @var list<string> */
    protected $hidden = [
        'password',
        'remember_token',
        'two_factor_secret',
        'two_factor_recovery_codes',
    ];

    /** @return array<string, string> */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'name' => 'string',
            'email' => 'string',
            'email_verified_at' => 'immutable_datetime',
            'password' => 'hashed',
            'remember_token' => 'string',
            'two_factor_secret' => 'string',
            'two_factor_recovery_codes' => 'string',
            'two_factor_confirmed_at' => 'immutable_datetime',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /** @return BelongsToMany<Household, $this> */
    public function households(): BelongsToMany
    {
        return $this->belongsToMany(Household::class)
            ->withPivot('role', 'joined_at', 'invited_by')
            ->withTimestamps();
    }

    /** @return HasOne<UserPreference, $this> */
    public function preference(): HasOne
    {
        return $this->hasOne(UserPreference::class);
    }
}
```

**Note:** Use `UserQuery` class for filtering users, NOT scopes on this model.

#### Household

```php
<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property string $id
 * @property string $name
 * @property HouseholdType $type
 * @property string|null $address
 * @property array<int, mixed>|null $settings
 * @property CarbonImmutable $created_at
 * @property CarbonImmutable $updated_at
 * @property-read bool $is_vacation
 * @property-read bool $is_short_term_rental
 */
final class Household extends Model
{
    /** @use HasFactory<HouseholdFactory> */
    use HasFactory, HasUuids;

    /** @return array<string, string> */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'name' => 'string',
            'type' => HouseholdType::class,
            'address' => 'string',
            'settings' => 'array',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /** @return BelongsToMany<User, $this> */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)
            ->withPivot('role', 'joined_at', 'invited_by')
            ->withTimestamps();
    }

    /** @return BelongsToMany<User, $this> */
    public function owners(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Owner);
    }

    /** @return BelongsToMany<User, $this> */
    public function admins(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Admin);
    }

    /** @return BelongsToMany<User, $this> */
    public function members(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Member);
    }

    /** @return BelongsToMany<User, $this> */
    public function cleaners(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Cleaner);
    }

    /** @return BelongsToMany<User, $this> */
    public function propertyManagers(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::PropertyManager);
    }

    /** @return HasMany<UserPreference, $this> */
    public function userPreferences(): HasMany
    {
        return $this->hasMany(UserPreference::class, 'default_household_id');
    }

    /** @return Attribute<bool, never> */
    public function isVacation(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->type === HouseholdType::Vacation,
        );
    }

    /** @return Attribute<bool, never> */
    public function isShortTermRental(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->type === HouseholdType::ShortTermRental,
        );
    }
}
```

**Note:** Use `HouseholdQuery` class for filtering households, NOT scopes on this model.

#### UserPreference

```php
<?php

declare(strict_types=1);

namespace App\Models;

use Carbon\CarbonImmutable;
use Database\Factories\UserPreferenceFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property string $id
 * @property string $user_id
 * @property string $locale
 * @property string $timezone
 * @property array<string, mixed> $notification_preferences
 * @property string|null $default_household_id
 * @property CarbonImmutable $created_at
 * @property CarbonImmutable $updated_at
 */
final class UserPreference extends Model
{
    /** @use HasFactory<UserPreferenceFactory> */
    use HasFactory, HasUuids;

    /** @return array<string, string> */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'user_id' => 'string',
            'locale' => 'string',
            'timezone' => 'string',
            'notification_preferences' => 'array',
            'default_household_id' => 'string',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return BelongsTo<Household, $this> */
    public function defaultHousehold(): BelongsTo
    {
        return $this->belongsTo(Household::class, 'default_household_id');
    }
}
```

### ❌ TODO MODELS

The following models need to be created following the same patterns as above:

- **Room** — Household rooms/spaces
- **TaskTemplate** — Reusable task templates (no scopes, use `TaskTemplateQuery`)
- **ScheduledTask** — Active scheduled tasks (no scopes, use `ScheduledTaskQuery`)
- **TaskCompletion** — Task completion records
- **HouseholdInvite** — Pending household invitations (no scopes, use `HouseholdInviteQuery`)

All TODO models should:

- Be marked `final`
- Use `HasUuids` trait
- Use `casts()` method (not `$casts` property)
- Have proper PHPDoc annotations
- Use immutable datetimes
- **NOT include any scope methods** (use Query Classes instead)

---

## Query Classes Pattern

Kasana uses **Query Classes** instead of Laravel scopes for all reusable query logic. This is a deliberate architectural decision documented in `AGENTS.md`.

### Why Query Classes?

**Problems with Laravel Scopes:**

1. **Discoverability:** Declared as `scopeActive()` but called as `->active()` — hard to trace origin
2. **Navigation:** Searching for "scopeActive" doesn't find usage
3. **Testability:** Requires database operations for testing
4. **Organization:** Query logic scattered across multiple models
5. **Reusability:** No central place to find and reuse query patterns

**Benefits of Query Classes:**

- ✅ Clear method signatures and return types
- ✅ Easy to test without database (inspect builder state)
- ✅ Centralized in `app/Queries/` directory
- ✅ Composable via constructor injection (adapter pattern)
- ✅ Search finds both declaration and usage

### Implementation Pattern

```php
// app/Queries/HouseholdQuery.php
<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\HouseholdType;
use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class HouseholdQuery
{
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = Household::query();

        return clone $this;  // IMPORTANT: Prevents shared builder state
    }

    public function forUser(User $user): self
    {
        $this->builder->whereHas('users', fn (Builder $q) =>
            $q->where('users.id', $user->id)
        );

        return $this;
    }

    public function ofType(HouseholdType $type): self
    {
        $this->builder->where('type', $type);

        return $this;
    }

    public function withUsers(): self
    {
        $this->builder->with('users');

        return $this;
    }

    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?Household
    {
        /** @var Household|null */
        return $this->builder->first();
    }

    /** @return Collection<int, Household> */
    public function get(): Collection
    {
        /** @var Collection<int, Household> */
        return $this->builder->get();
    }
}
```

### Usage in Actions

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdType;
use App\Models\User;
use App\Queries\HouseholdQuery;
use Illuminate\Database\Eloquent\Collection;

final readonly class GetUserVacationHomes
{
    public function __construct(
        private HouseholdQuery $query,
    ) {}

    /** @return Collection<int, Household> */
    public function handle(User $user): Collection
    {
        return ($this->query)()
            ->forUser($user)
            ->ofType(HouseholdType::Vacation)
            ->withUsers()
            ->get();
    }
}
```

### Testing Query Classes

Test query logic WITHOUT database by inspecting builder state:

```php
<?php

declare(strict_types=1);

namespace Tests\Unit\Queries;

use App\Enums\HouseholdType;
use App\Queries\HouseholdQuery;

test('filters by household type', function (): void {
    $query = new HouseholdQuery();
    $builder = ($query)()->ofType(HouseholdType::Vacation)->builder();

    $wheres = $builder->getQuery()->wheres;

    expect($wheres)->toHaveCount(1)
        ->and($wheres[0]['type'])->toBe('Basic')
        ->and($wheres[0]['column'])->toBe('type')
        ->and($wheres[0]['value'])->toBe(HouseholdType::Vacation);
});
```

### Key Patterns

1. **`__invoke()` for initialization** — Keeps constructor free for DI
2. **`return clone $this;` in `__invoke()`** — Prevents shared builder state between invocations
3. **Fluent interface** — All filter methods return `$this`
4. **Explicit result methods** — `builder()`, `first()`, `get()`, `count()`, etc.
5. **Type safety** — Full PHPDoc annotations on return types

**CRITICAL:** Models should NOT have scopes. All query logic goes in Query Classes located in `app/Queries/`.

---

## Advanced Patterns

### RecurrenceRule Value Object

For complex task scheduling (when `TaskFrequency::Custom`), Kasana uses the **RecurrenceRule** value object that implements iCal RRULE format.

**When to use:**

- Tasks that recur on specific days of week (e.g., "Every Monday and Wednesday")
- Monthly tasks on specific dates (e.g., "1st and 15th of each month")
- Tasks with end dates or occurrence counts
- Any pattern not covered by standard TaskFrequency cases

**Implementation:**

```php
// app/Values/RecurrenceRule.php
<?php

declare(strict_types=1);

namespace App\Values;

use Carbon\Carbon;

final readonly class RecurrenceRule
{
    public function __construct(
        public string $frequency,      // DAILY, WEEKLY, MONTHLY, YEARLY
        public ?int $interval = null,  // Repeat every N periods
        public ?int $count = null,     // Stop after N occurrences
        public ?Carbon $until = null,  // Stop at date
        public ?array $byDay = null,   // Days of week (MO, TU, WE...)
        public ?array $byMonthDay = null, // Days of month (1-31)
    ) {}

    public static function fromString(string $rrule): self
    {
        // Parse iCal RRULE format
        // Example: "FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,WE,FR"
    }

    public function toString(): string
    {
        // Generate iCal RRULE format
    }

    public function getNextOccurrence(Carbon $after): ?Carbon
    {
        // Calculate next occurrence after given date
    }
}

// app/Casts/RecurrenceRuleCast.php
<?php

declare(strict_types=1);

namespace App\Casts;

use App\Values\RecurrenceRule;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;

final class RecurrenceRuleCast implements CastsAttributes
{
    public function get($model, string $key, $value, array $attributes): ?RecurrenceRule
    {
        return $value ? RecurrenceRule::fromString($value) : null;
    }

    public function set($model, string $key, $value, array $attributes): ?string
    {
        return $value instanceof RecurrenceRule ? $value->toString() : $value;
    }
}
```

**Usage in ScheduledTask model:**

```php
protected function casts(): array
{
    return [
        'recurrence_rule' => RecurrenceRuleCast::class,
        'frequency' => TaskFrequency::class,
        // ...
    ];
}
```

**Note:** RecurrenceRule exists as an alternative to simple frequency enums for advanced use cases (primarily property management workflows). Full RRULE implementation is Phase 3 scope.

---

## Actions

All actions follow the pattern: `final readonly class` with `handle()` method and constructor dependency injection.

### CreateHousehold

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use App\Models\Household;
use App\Models\User;
use Illuminate\Support\Facades\DB;

final readonly class CreateHousehold
{
    public function handle(
        User $user,
        string $name,
        HouseholdType $type,
        ?string $address = null
    ): Household {
        return DB::transaction(function () use ($user, $name, $type, $address) {
            $household = Household::query()->create([
                'name' => $name,
                'type' => $type,
                'address' => $address,
            ]);

            $household->users()->attach($user->id, [
                'role' => HouseholdRole::Owner,
                'joined_at' => now(),
            ]);

            return $household->fresh();
        });
    }
}
```

### CompleteTask

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\ScheduledTask;
use App\Models\TaskCompletion;
use App\Models\User;
use Illuminate\Support\Facades\DB;

final readonly class CompleteTask
{
    public function handle(
        ScheduledTask $task,
        User $user,
        ?string $notes = null,
        ?int $rating = null
    ): TaskCompletion {
        return DB::transaction(function () use ($task, $user, $notes, $rating) {
            $completion = TaskCompletion::query()->create([
                'scheduled_task_id' => $task->id,
                'completed_by' => $user->id,
                'household_id' => $task->household_id,
                'notes' => $notes,
                'rating' => $rating,
                'completed_at' => now(),
            ]);

            $task->update([
                'last_completed_at' => now(),
                'next_due_at' => $task->calculateNextDueDate(),
            ]);

            // Handle task rotation
            if ($task->rotation_enabled && $task->rotation_members) {
                $nextIndex = ($task->rotation_index + 1) % count($task->rotation_members);
                $task->update([
                    'rotation_index' => $nextIndex,
                    'assigned_to' => $task->rotation_members[$nextIndex],
                ]);
            }

            return $completion->fresh();
        });
    }
}
```

### Additional Actions (TODO)

Following actions need to be implemented in subsequent phases:

- **Phase 2:** CreateInvite, AcceptInvite, CancelInvite, AddMemberToHousehold, RemoveMemberFromHousehold, UpdateMemberRole
- **Phase 3:** CreateRoom, UpdateRoom, DeleteRoom, CreateTask, UpdateTask, DeleteTask, ToggleTaskRotation
- **Phase 5:** TriggerGuestTurnover, AssignCleanerToProperty, GenerateInventoryReport

---

## Translations

All translations use numeric keys matching enum integer values.

### `lang/en/enums.php`

```php
<?php

declare(strict_types=1);

return [
    'household_type' => [
        1 => 'Solo',
        2 => 'Couple',
        3 => 'Family',
        4 => 'Roommates',
        5 => 'Vacation Home',
        6 => 'Short-Term Rental',
    ],
    'household_role' => [
        1 => 'Owner',
        2 => 'Admin',
        3 => 'Member',
        4 => 'Cleaner',
        5 => 'Property Manager',
    ],
    'task_frequency' => [
        1 => 'Daily',
        2 => 'Every Other Day',
        3 => 'Twice Weekly',
        4 => 'Weekly',
        5 => 'Biweekly',
        6 => 'Monthly',
        7 => 'Quarterly',
        8 => 'Yearly',
        9 => 'Custom',
    ],
    'room_category' => [
        1 => 'Kitchen',
        2 => 'Bathroom',
        3 => 'Bedroom',
        4 => 'Living Room',
        5 => 'Laundry',
        6 => 'General',
        7 => 'Outdoor',
        8 => 'Pet Area',
        9 => 'Balcony',
    ],
    'task_category' => [
        1 => 'Cleaning',
        2 => 'Organizing',
        3 => 'Maintenance',
        4 => 'Pet Care',
        5 => 'Shopping',
        6 => 'Cooking',
        7 => 'Laundry',
        8 => 'Trash & Recycling',
        9 => 'Gardening',
        10 => 'Childcare',
        11 => 'Bills & Admin',
        12 => 'General',
        13 => 'Guest Turnover',
        14 => 'Pre-Arrival',
        15 => 'Post-Departure',
        16 => 'Inventory Check',
    ],
    'invite_status' => [
        1 => 'Pending',
        2 => 'Accepted',
        3 => 'Expired',
        4 => 'Cancelled',
    ],
    'task_trigger_event' => [
        1 => 'Manual',
        2 => 'Guest Checkout',
        3 => 'Guest Check-in',
        4 => 'Property Vacant',
        5 => 'Property Occupied',
        6 => 'Season Start',
        7 => 'Season End',
    ],
];
```

### `lang/pt/enums.php`

```php
<?php

declare(strict_types=1);

return [
    'household_type' => [
        1 => 'Individual',
        2 => 'Casal',
        3 => 'Família',
        4 => 'Colegas de casa',
        5 => 'Casa de férias',
        6 => 'Alojamento de curta duração',
    ],
    'household_role' => [
        1 => 'Proprietário',
        2 => 'Administrador',
        3 => 'Membro',
        4 => 'Profissional de limpeza',
        5 => 'Gestor de propriedade',
    ],
    'task_frequency' => [
        1 => 'Diário',
        2 => 'Dia sim, dia não',
        3 => 'Duas vezes por semana',
        4 => 'Semanal',
        5 => 'Quinzenal',
        6 => 'Mensal',
        7 => 'Trimestral',
        8 => 'Anual',
        9 => 'Personalizado',
    ],
    'room_category' => [
        1 => 'Cozinha',
        2 => 'Casa de banho',
        3 => 'Quarto',
        4 => 'Sala',
        5 => 'Lavandaria',
        6 => 'Geral',
        7 => 'Exterior',
        8 => 'Área para animais',
        9 => 'Varanda',
    ],
    'task_category' => [
        1 => 'Limpeza',
        2 => 'Organização',
        3 => 'Manutenção',
        4 => 'Cuidado com animais',
        5 => 'Compras',
        6 => 'Cozinhar',
        7 => 'Roupa',
        8 => 'Lixo e reciclagem',
        9 => 'Jardinagem',
        10 => 'Cuidado infantil',
        11 => 'Contas e administração',
        12 => 'Geral',
        13 => 'Rotação de hóspedes',
        14 => 'Pré-chegada',
        15 => 'Pós-partida',
        16 => 'Verificação de inventário',
    ],
    'invite_status' => [
        1 => 'Pendente',
        2 => 'Aceite',
        3 => 'Expirado',
        4 => 'Cancelado',
    ],
    'task_trigger_event' => [
        1 => 'Manual',
        2 => 'Check-out de hóspede',
        3 => 'Check-in de hóspede',
        4 => 'Propriedade vaga',
        5 => 'Propriedade ocupada',
        6 => 'Início de temporada',
        7 => 'Fim de temporada',
    ],
];
```

---

## Testing with Pest

Kasana uses Pest v4 for all testing with specific conventions from `AGENTS.md`.

### Test Structure

**Flat organization** — No nested subdirectories:

- ✅ `tests/Unit/Actions/CreateHouseholdTest.php`
- ✅ `tests/Feature/Controllers/HouseholdControllerTest.php`
- ❌ `tests/Unit/Actions/Household/CreateHouseholdTest.php`

### Test Naming

**Use imperative mood** — Describe what the code does:

```php
// ✅ Correct
test('creates household with valid data', function (): void { });
test('attaches owner with correct role', function (): void { });
test('validates required fields', function (): void { });

// ❌ Wrong
test('it creates household with valid data', function (): void { });
test('it should attach owner', function (): void { });
```

### Action Testing

**Resolve from container** using `beforeEach`:

```php
<?php

use App\Actions\CreateHousehold;
use App\Enums\HouseholdType;
use App\Models\User;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = app(CreateHousehold::class);
    }
);

test('creates household with all fields', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    $household = $this->action->handle(
        user: $user,
        name: 'Test Home',
        type: HouseholdType::Family,
        address: '123 Main St'
    );

    expect($household->name)->toBe('Test Home')
        ->and($household->type)->toBe(HouseholdType::Family)
        ->and($household->address)->toBe('123 Main St')
        ->and($household->users)->toHaveCount(1);
});

test('attaches user as owner', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    $household = $this->action->handle(
        user: $user,
        name: 'Test Home',
        type: HouseholdType::Solo
    );

    $pivot = $household->users()->where('user_id', $user->id)->first()?->pivot;

    expect($pivot)->not->toBeNull()
        ->and($pivot->role)->toBe(HouseholdRole::Owner->value);
});
```

### Query Class Testing

**Test without database** — Inspect builder state:

```php
<?php

use App\Enums\HouseholdType;
use App\Queries\HouseholdQuery;

test('filters by household type', function (): void {
    $query = new HouseholdQuery();
    $builder = ($query)()->ofType(HouseholdType::Vacation)->builder();

    $wheres = $builder->getQuery()->wheres;

    expect($wheres)->toHaveCount(1)
        ->and($wheres[0]['type'])->toBe('Basic')
        ->and($wheres[0]['column'])->toBe('type')
        ->and($wheres[0]['value'])->toBe(HouseholdType::Vacation);
});

test('filters by user', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    $query = new HouseholdQuery();
    $builder = ($query)()->forUser($user)->builder();

    expect($builder->getQuery()->wheres)->toHaveCount(1);
    // Additional assertions on whereHas structure
});
```

### Factory Usage

**Always use `createQuietly()`** — Prevents events:

```php
/** @var User $user */
$user = User::factory()->createQuietly(['name' => 'Test User']);

/** @var Household $household */
$household = Household::factory()->createQuietly();
```

### Exception Testing

**Use `->throws()` method**:

```php
use Illuminate\Validation\ValidationException;

test('requires valid email', function (): void {
    CreateUserData::validateAndCreate([]);
})->throws(ValidationException::class, 'email');
```

### Type Hints & Annotations

**Always annotate variables and exceptions**:

```php
test('example test',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        expect($user->id)->toBeString();
    }
);
```

### Running Tests

```bash
# Lint code style
composer test:lint

# Run all tests
composer test

# Single file
php artisan test --compact tests/Feature/HouseholdControllerTest.php

# Filter by name
php artisan test --compact --filter="creates household"
```

### Before Commits

**ALWAYS run both:**

```bash
composer test:lint  # Check code style
composer test       # Run full test suite
```

---

## Task Template Seeder

Seed database with common household and property management tasks.

```php
<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use App\Models\TaskTemplate;
use Illuminate\Database\Seeder;

final class TaskTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $tasks = [
            // KITCHEN
            ['name' => 'Wipe countertops', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 5],
            ['name' => 'Wash dishes', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 15],
            ['name' => 'Clean stovetop', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 5],
            ['name' => 'Sweep kitchen floor', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 5],
            ['name' => 'Mop kitchen floor', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 15],
            ['name' => 'Clean microwave', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 5],
            ['name' => 'Clean oven', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Monthly, 'estimated_minutes' => 30],
            ['name' => 'Clean refrigerator', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Monthly, 'estimated_minutes' => 30],
            ['name' => 'Empty trash', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Trash, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 3],
            ['name' => 'Clean sink', 'room_category' => RoomCategory::Kitchen, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 3],

            // BATHROOM
            ['name' => 'Clean toilet', 'room_category' => RoomCategory::Bathroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 5],
            ['name' => 'Clean shower/bathtub', 'room_category' => RoomCategory::Bathroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 15],
            ['name' => 'Clean bathroom sink', 'room_category' => RoomCategory::Bathroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 3],
            ['name' => 'Clean mirror', 'room_category' => RoomCategory::Bathroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 3],
            ['name' => 'Mop bathroom floor', 'room_category' => RoomCategory::Bathroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 10],
            ['name' => 'Replace towels', 'room_category' => RoomCategory::Bathroom, 'task_category' => TaskCategory::General, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 3],

            // BEDROOM
            ['name' => 'Make bed', 'room_category' => RoomCategory::Bedroom, 'task_category' => TaskCategory::General, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 3],
            ['name' => 'Change bed sheets', 'room_category' => RoomCategory::Bedroom, 'task_category' => TaskCategory::Laundry, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 10],
            ['name' => 'Vacuum bedroom', 'room_category' => RoomCategory::Bedroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 10],
            ['name' => 'Dust surfaces', 'room_category' => RoomCategory::Bedroom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 10],

            // LIVING ROOM
            ['name' => 'Vacuum living room', 'room_category' => RoomCategory::LivingRoom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 10],
            ['name' => 'Dust furniture', 'room_category' => RoomCategory::LivingRoom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 10],
            ['name' => 'Clean TV screen', 'room_category' => RoomCategory::LivingRoom, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 3],
            ['name' => 'Tidy up / declutter', 'room_category' => RoomCategory::LivingRoom, 'task_category' => TaskCategory::Organizing, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 10],

            // LAUNDRY
            ['name' => 'Do laundry', 'room_category' => RoomCategory::Laundry, 'task_category' => TaskCategory::Laundry, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 15],
            ['name' => 'Fold and put away clothes', 'room_category' => RoomCategory::Laundry, 'task_category' => TaskCategory::Laundry, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 15],

            // GENERAL
            ['name' => 'Take out recycling', 'room_category' => RoomCategory::General, 'task_category' => TaskCategory::Trash, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 5],
            ['name' => 'Water plants', 'room_category' => RoomCategory::General, 'task_category' => TaskCategory::Gardening, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 5],

            // PET
            ['name' => 'Clean litter box', 'room_category' => RoomCategory::Pet, 'task_category' => TaskCategory::Pet, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 5],
            ['name' => 'Vacuum pet hair', 'room_category' => RoomCategory::Pet, 'task_category' => TaskCategory::Cleaning, 'suggested_frequency' => TaskFrequency::TwiceWeekly, 'estimated_minutes' => 15],
            ['name' => 'Wash pet bedding', 'room_category' => RoomCategory::Pet, 'task_category' => TaskCategory::Laundry, 'suggested_frequency' => TaskFrequency::Weekly, 'estimated_minutes' => 10],
            ['name' => 'Clean food/water bowls', 'room_category' => RoomCategory::Pet, 'task_category' => TaskCategory::Pet, 'suggested_frequency' => TaskFrequency::Daily, 'estimated_minutes' => 3],
        ];

        foreach ($tasks as $taskData) {
            TaskTemplate::query()->create([
                'name' => $taskData['name'],
                'room_category' => $taskData['room_category'],
                'task_category' => $taskData['task_category'],
                'suggested_frequency' => $taskData['suggested_frequency'],
                'estimated_minutes' => $taskData['estimated_minutes'],
                'is_active' => true,
            ]);
        }
    }
}
```

**TODO Phase 5:** Add property management specific tasks:

- Guest turnover deep clean (120 min)
- Check-in preparation (30 min)
- Post-checkout inspection (20 min)
- Inventory check (15 min)
- Linen replacement (10 min)
- Welcome package setup (15 min)
- Key handoff coordination (5 min)
- Property condition report (30 min)

---

## Phase Plan

### Phase 1: Foundation ✅ Partially Complete (60%)

**Status:** Core architecture in place, missing task/room implementations

#### ✅ **Completed:**

- ✅ Laravel 12 + React 19 + TypeScript scaffolded
- ✅ Fortify authentication (login, register, 2FA, password reset, email verification)
- ✅ Inertia.js v2 configured with SSR support
- ✅ Wayfinder for type-safe routing between backend and frontend
- ✅ All 6 enums created with `HasTranslations` trait
- ✅ Core migrations: `households`, `household_user`, `user_preferences`
- ✅ Core models: `User`, `Household`, `UserPreference` with proper relationships
- ✅ Translation files (en, pt) with all enum values
- ✅ Testing setup with Pest v4
- ✅ Code quality tooling (Pint, PHPStan via Larastan)

#### ❌ **TODO:**

- [ ] Remaining 5 migrations (`household_invites`, `rooms`, `task_templates`, `scheduled_tasks`, `task_completions`)
- [ ] Remaining 5 models (`HouseholdInvite`, `Room`, `TaskTemplate`, `ScheduledTask`, `TaskCompletion`)
- [ ] TaskTemplate seeder (basic household tasks + property management tasks)
- [ ] Basic Query classes (`HouseholdQuery`, `UserQuery`, `TaskTemplateQuery`)
- [ ] Factories for all models

---

### Phase 2: Households & Invites ⬜ Not Started

**Dependencies:** Phase 1 complete

**Goal:** Complete household management with member invitations and role-based permissions.

- [ ] `HouseholdInvite` migration + model + factory
- [ ] Household CRUD actions (`CreateHousehold` ✅, `UpdateHousehold`, `DeleteHousehold`)
- [ ] `HouseholdQuery` class with filters (`forUser()`, `ofType()`, `withMembers()`)
- [ ] Invite actions:
    - [ ] `CreateInvite` (generates token, sends email)
    - [ ] `AcceptInvite` (validates token, adds user to household)
    - [ ] `CancelInvite`
    - [ ] `ResendInvite`
- [ ] Member management actions:
    - [ ] `AddMemberToHousehold`
    - [ ] `RemoveMemberFromHousehold`
    - [ ] `UpdateMemberRole` (with permission checks)
- [ ] Household switching (session-based with UserPreference default)
- [ ] Household settings UI (React)
    - [ ] Update name, address, type
    - [ ] Manage settings JSON
- [ ] Member management UI (React)
    - [ ] List members with roles
    - [ ] Invite via email
    - [ ] Update member roles (permission gated)
    - [ ] Remove members
- [ ] Invite acceptance flow (React)
    - [ ] Public invite acceptance page
    - [ ] Token validation
    - [ ] Create account or link to existing

---

### Phase 3: Task Engine Core ⬜ Not Started

**Dependencies:** Phase 2 complete

**Goal:** Implement core task scheduling, templates, and completion tracking.

- [ ] `Room` migration + model + factory
- [ ] `TaskTemplate` migration + model + factory
- [ ] `ScheduledTask` migration + model + factory (with RecurrenceRule cast)
- [ ] `TaskCompletion` migration + model + factory
- [ ] TaskTemplate seeder with ~35 common household tasks
- [ ] Query classes:
    - [ ] `RoomQuery` (`forHousehold()`, `ordered()`)
    - [ ] `TaskTemplateQuery` (`active()`, `forCategory()`, `forRoomCategory()`)
    - [ ] `ScheduledTaskQuery` (`forHousehold()`, `assignedTo()`, `overdue()`, `dueToday()`, `upcoming()`, `active()`)
    - [ ] `TaskCompletionQuery` (`forTask()`, `forHousehold()`, `byUser()`, `recent()`)
- [ ] Task CRUD actions:
    - [ ] `CreateTask`
    - [ ] `UpdateTask`
    - [ ] `DeleteTask`
    - [ ] `ToggleTaskRotation`
    - [ ] `AssignTask`
- [ ] Room CRUD actions:
    - [ ] `CreateRoom`
    - [ ] `UpdateRoom`
    - [ ] `DeleteRoom`
    - [ ] `ReorderRooms`
- [ ] `CompleteTask` action with rotation logic
- [ ] RecurrenceRule basic implementation (parse/generate RRULE strings)
- [ ] Room management UI (React)
    - [ ] List/grid view of rooms
    - [ ] Create/edit room modal
    - [ ] Drag-and-drop reordering
    - [ ] Room icon picker
- [ ] Task creation/editing UI (React)
    - [ ] Task form with all fields
    - [ ] Template selection
    - [ ] Frequency selector (simple + custom with RRULE)
    - [ ] Room assignment
    - [ ] Member assignment
    - [ ] Rotation settings

---

### Phase 4: Dashboard & Task Views ⬜ Not Started

**Dependencies:** Phase 3 complete

**Goal:** Build primary user interfaces for viewing and completing tasks.

- [ ] Household dashboard (React)
    - [ ] Overview stats card:
        - [ ] Overdue count (red badge)
        - [ ] Due today count (yellow badge)
        - [ ] Upcoming this week count
    - [ ] Task distribution by member (bar chart or pie chart)
    - [ ] Recent completions timeline
    - [ ] Quick actions (create task, invite member)
- [ ] "My Tasks" view (React)
    - [ ] Tabbed interface:
        - [ ] Overdue tab (sorted by days overdue)
        - [ ] Today tab
        - [ ] Upcoming tab (next 7 days)
        - [ ] All tab
    - [ ] Filters:
        - [ ] By room
        - [ ] By frequency
        - [ ] By estimated time
    - [ ] Sort options (due date, created date, estimated time)
    - [ ] Task card component with:
        - [ ] Task name, description
        - [ ] Room badge
        - [ ] Due date with visual indicator
        - [ ] Estimated time badge
        - [ ] Quick complete button
- [ ] Task completion flow (React)
    - [ ] Complete button → modal
    - [ ] Optional notes textarea
    - [ ] Optional rating (1-5 stars)
    - [ ] Photo upload (future Phase 5+)
    - [ ] Completion confirmation with next due date
- [ ] Task detail view (React)
    - [ ] Full task information
    - [ ] Completion history
    - [ ] Edit button (permission gated)
    - [ ] Delete button (permission gated)
- [ ] Calendar view (React)
    - [ ] Month view with due dates
    - [ ] Week view with daily breakdown
    - [ ] Task filtering by room/member
    - [ ] Drag-and-drop reschedule (future Phase 5+)
- [ ] Task history/completions view (React)
    - [ ] List of all completions
    - [ ] Filter by task, member, date range
    - [ ] Show notes and ratings
    - [ ] Export to CSV (future Phase 7+)

---

### Phase 5: Property Management Features ⬜ Not Started

**Dependencies:** Phase 4 complete

**Goal:** Add features specific to vacation homes, short-term rentals, and professional cleaning services.

- [ ] Event-triggered task system:
    - [ ] `TriggerTasksByEvent` action
    - [ ] Event listeners for task triggers
    - [ ] Booking platform webhook handlers (Airbnb, VRBO, Booking.com)
- [ ] Property management task templates:
    - [ ] Guest turnover workflow (checklist of subtasks)
    - [ ] Pre-arrival checklist
    - [ ] Post-departure inspection
    - [ ] Seasonal maintenance tasks
    - [ ] Deep cleaning schedules
- [ ] Task workflows:
    - [ ] Multi-step task sequences
    - [ ] Dependencies between tasks
    - [ ] Conditional task triggering
- [ ] Cleaner dashboard (React)
    - [ ] Assigned properties list
    - [ ] Today's turnovers with addresses
    - [ ] Task checklists for each property
    - [ ] Photo upload for completed tasks
    - [ ] Notes/issues reporting
    - [ ] Completion history with ratings
- [ ] Property Manager oversight (React)
    - [ ] Multi-property dashboard
    - [ ] Staff assignment interface
    - [ ] Performance metrics per cleaner
    - [ ] Issue tracking and resolution
    - [ ] Quality control reports
- [ ] Guest turnover automation:
    - [ ] Auto-schedule tasks based on checkout time
    - [ ] Assign to available cleaner
    - [ ] Send notifications
    - [ ] Track completion status
    - [ ] Quality checks before next check-in
- [ ] Inventory tracking:
    - [ ] Track supplies per property
    - [ ] Low stock alerts
    - [ ] Auto-generate shopping lists
    - [ ] Supplier management
    - [ ] Cost tracking

---

### Phase 6: AI-Powered Features ⬜ Future

**Dependencies:** Phase 5 complete

**Status:** Deferred — Requires `laravel/ai` package installation

**Goal:** Add AI-powered onboarding and smart task recommendations.

- [ ] Install Laravel AI SDK (`composer require laravel/ai`)
- [ ] Configure Anthropic integration
- [ ] PlanGenerator AI agent:
    - [ ] Analyze household profile (type, size, members, pets)
    - [ ] Match tasks from template library
    - [ ] Assign tasks fairly across members
    - [ ] Adjust frequency based on preferences
    - [ ] Generate room structure
- [ ] AI-powered onboarding wizard (React):
    - [ ] Guided questionnaire (household details)
    - [ ] Member setup with names and availability
    - [ ] Cleaning style preferences
    - [ ] AI generates personalized plan
    - [ ] Review and customize generated plan
    - [ ] One-click import to household
- [ ] Smart task suggestions:
    - [ ] Recommend tasks based on household type
    - [ ] Seasonal task recommendations
    - [ ] Maintenance reminders based on property age
    - [ ] Suggest rotation patterns
- [ ] Intelligent scheduling:
    - [ ] Optimize task distribution
    - [ ] Balance workload across members
    - [ ] Detect and suggest improvements
- [ ] Natural language task creation:
    - [ ] "Add a task to clean the kitchen every Monday"
    - [ ] AI parses and creates structured task
    - [ ] Suggest template matches

---

### Phase 7: Admin & Polish ⬜ Future

**Dependencies:** Phase 6 complete

**Goal:** Add administrative tools, notifications, and audit trails.

- [ ] Optional Filament admin panel (see "Future: Filament" section)
    - [ ] User management
    - [ ] Household oversight
    - [ ] Task template management
    - [ ] System configuration
    - [ ] Analytics dashboard
- [ ] Notification system:
    - [ ] Task due reminders (email, in-app)
    - [ ] Overdue alerts
    - [ ] Assignment notifications
    - [ ] Completion confirmations
    - [ ] Invite notifications
    - [ ] Team member notifications
- [ ] Activity log:
    - [ ] Track all task completions
    - [ ] Member changes (added, removed, role updated)
    - [ ] Settings updates
    - [ ] Audit trail for compliance
    - [ ] Filterable activity feed
- [ ] Email templates:
    - [ ] Welcome email
    - [ ] Invite email with accept link
    - [ ] Task reminder email
    - [ ] Weekly digest email
    - [ ] Report generation email
- [ ] Reports & exports:
    - [ ] Completion reports (CSV, PDF)
    - [ ] Member activity reports
    - [ ] Time tracking reports
    - [ ] Custom date ranges

---

### Phase 8: Deploy ⬜ Future

**Dependencies:** Phase 7 complete

**Goal:** Production deployment and optimization.

- [ ] Laravel Cloud setup:
    - [ ] Environment configuration
    - [ ] Database provisioning
    - [ ] Redis caching layer
    - [ ] Queue workers
    - [ ] Scheduler configuration
- [ ] Production optimization:
    - [ ] Database indexing strategy
    - [ ] Query optimization (N+1 prevention)
    - [ ] Route caching
    - [ ] Config caching
    - [ ] View caching
    - [ ] OPcache tuning
- [ ] Security audit:
    - [ ] CSRF protection verification
    - [ ] XSS prevention review
    - [ ] SQL injection testing
    - [ ] Rate limiting configuration
    - [ ] SSL/TLS setup
- [ ] Monitoring & logging:
    - [ ] Laravel Pulse for performance monitoring
    - [ ] Error tracking (Sentry/Flare)
    - [ ] Log aggregation
    - [ ] Uptime monitoring
    - [ ] Alert configuration
- [ ] Backup strategy:
    - [ ] Automated database backups
    - [ ] File storage backups
    - [ ] Backup retention policy
    - [ ] Disaster recovery plan
- [ ] CDN setup:
    - [ ] Asset distribution
    - [ ] Image optimization
    - [ ] Cache headers
- [ ] Performance testing:
    - [ ] Load testing
    - [ ] Stress testing
    - [ ] Scalability validation

---

## Future: Optional Filament Admin Panel

**Status:** Phase 7 — Not yet implemented

Kasana may include an optional Filament 4 admin panel for back-office operations and system administration. This is separate from the main Inertia/React application and provides administrative oversight.

### Planned Features

- **User Management**
    - View/search all users
    - Edit user details
    - Suspend/unsuspend accounts
    - Reset passwords
    - View user households and activity
- **Household Oversight**
    - View all households
    - Inspect household configurations
    - View household members and roles
    - Resolve disputes
    - Delete households (with confirmation)
- **Task Template Management**
    - CRUD operations on global task templates
    - Categorization and tagging
    - Activate/deactivate templates
    - Usage statistics (how many households use each template)
- **System Configuration**
    - Application settings
    - Feature flags
    - Integration configurations (booking platforms, email services)
    - Rate limiting rules
- **Analytics Dashboard**
    - Total users, households, tasks
    - Growth charts
    - Popular task templates
    - Completion rates
    - User engagement metrics

### Installation (Future)

```bash
composer require filament/filament:"^4.0"
php artisan filament:install --panels
```

### Setup Notes

- Admin panel on separate subdomain: `admin.kasana.app`
- Role-based access control (SuperAdmin role only)
- Read-only access for support staff
- Separate authentication from main app (dedicated admin login)
- Audit log for all admin actions

### Resources to Create

```bash
php artisan make:filament-resource User --generate
php artisan make:filament-resource Household --generate
php artisan make:filament-resource TaskTemplate --generate
```

**Decision:** Filament is optional and deferred. Evaluate need after Phase 6 based on:

- Support volume
- Need for administrative oversight
- Internal team size
- Compliance requirements

---

## Notes & Decisions Log

### Project Identity

- **Name:** Kasana
- **Domain:** kasana.app
- **Version:** Blueprint v3 (Property Management Edition)

### Technology Decisions

- **Stack:** Laravel 12 + Inertia v2 + React 19 + Fortify + Wayfinder + Tailwind CSS v4
- **AI Provider:** Anthropic (via Laravel AI SDK) — Phase 6
- **Admin:** Filament 4 (optional) — Phase 7
- **Deployment:** Laravel Cloud

### Architectural Decisions

- **Coding Standards:**
    - Final action classes with `handle()` method (NOT `execute()`)
    - Int-backed enums with `HasTranslations` trait
    - NO migration defaults or cascades
    - UUID primary keys on all models
    - NO scopes — Query Classes pattern exclusively
    - Immutable datetimes for consistency
- **Translations:** i18n ready from day one (en, pt) with numeric enum keys
- **Tenancy:** Lightweight many-to-many users↔households with session-based switching
- **Query Pattern:** Explicit Query Classes instead of scopes for discoverability and testability
- **Testing:** Pest v4 with imperative mood test names, factory `createQuietly()`, container resolution for actions

### Scope Evolution

**Original Vision (v1-v2):** Personal household cleaning app for families and roommates.

**Current Vision (v3):** Expanded to **household operations platform** serving:

1. Personal households (solo, couples, families, roommates)
2. Property management (vacation homes, short-term rentals)
3. Professional cleaning services integration

**New Enums Added:**

- `HouseholdType::Vacation` and `HouseholdType::ShortTermRental`
- `HouseholdRole::Cleaner` and `HouseholdRole::PropertyManager`
- `TaskCategory` enum with 16 cases (including property management categories)
- `TaskTriggerEvent` enum for event-based task automation

**New Features Added:**

- RecurrenceRule value object for complex scheduling
- Event-triggered task workflows
- Guest turnover automation
- Property manager oversight tools
- Cleaner-specific dashboards

### Future Expansion

- **Phase 2+:** Meal planning module
- **Post-launch:** Native apps via NativePHP
- **Integration:** Booking platforms (Airbnb, VRBO, Booking.com)
- **IoT:** Smart home device integrations
- **Marketplace:** Third-party services (cleaners, maintenance, supplies)

---

**Last Updated:** February 2026
**Blueprint Version:** v3.0
**Implementation Status:** Phase 1 (60% complete)
