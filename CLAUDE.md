<laravel-boost-guidelines>
=== .ai/app.actions rules ===

# App/Actions guidelines

- This application uses the Action pattern and prefers for much logic to live in reusable and composable Action classes.
- Actions live in `app/Actions`, they are named based on what they do, with no suffix.
- Actions will be called from many different places: jobs, commands, HTTP requests, API requests, MCP requests, and more.
- Create dedicated Action classes for business logic with a single `handle()` method.
- Inject dependencies via constructor using private properties.
- Create new actions with `php artisan make:action "{name}" --no-interaction`
- Wrap complex operations in `DB::transaction()` within actions when multiple models are involved.
- Some actions won't require dependencies via `__construct` and they can use just the `handle()` method.

<code-snippet name="Example action class" lang="php">
<?php

declare(strict_types=1);

namespace App\Actions;

final readonly class CreateFavorite
{
    public function __construct(private FavoriteService $favorites)
    {
        //
    }

    public function handle(User $user, string $favorite): bool
    {
        return $this->favorites->add($user, $favorite);
    }
}
?>
</code-snippet>

=== .ai/app.models rules ===

# App/Models guidelines

- Models are unguarded by default, so you can mass assign any attributes without needing to specify them in a `$fillable` property.
- **ALWAYS** cast all attributes.
- **ALWAYS** use uuids for primary keys, and use the trait `HasUuids`.
- **ALWAYS** type hint all properties and methods, properties must type hint whith property-read.

=== .ai/app.queries rules ===

# App/Queries guidelines

## Query Classes Pattern (Anti-Scopes Decision)

## Context

Laravel scopes are the framework's recommended approach for reusable query logic in Eloquent models. However, using scopes in models creates several challenges:

1. **Discoverability Problem**: A scope is declared as `scopeOfUser()` in the model but called as `->ofUser()` in code, making it difficult to trace where query logic originates
2. **Codebase Navigation**: Searching for "scopeOfUser" doesn't find its usage, requiring searches for "ofUser" which matches many unrelated results
3. **Testability**: Scopes require database operations for testing
4. **Organization**: Query logic scattered across multiple models
5. **Reusability**: No central place to find and reuse query patterns

We adopt the **Query Class Pattern** as an alternative to Laravel scopes. Query classes encapsulate read operations in dedicated classes that return Eloquent Builders or raw query results.

### Core Principles

1. **All read operations** go through Query classes
2. **No scopes** in models for reusable query logic
3. **Centralized location**: `app/Modules/{Module}/Queries/` or `app/Legacy/Queries/`
4. **Fluent interface**: Methods return `$this` for chaining
5. **Explicit contracts**: Clear return types for testability
6. **Extensible via adapter pattern**: Base queries can be extended

### Why `__invoke()` Method?

The `__invoke()` method is used for query initialization to keep the constructor available for dependency injection and extensibility:

<code-snippet name="UserQuery __invoke example" lang="php">
final class UserQuery
{
    private Builder $builder;

    public function __construct(
        private UserRepository $repository,  // Constructor for DI
    ) {}

    public function __invoke(): self
    {
        $this->builder = $this->repository->query();

        return clone $this;
    }
}
</code-snippet>

**Benefits:**
1. **Constructor reserved for dependencies** - Can inject repositories, services, or other queries
2. **Adapter pattern support** - Base queries can be injected and extended
3. **Clear separation** - Construction vs initialization are distinct concerns
4. **Testability** - Easy to mock dependencies in constructor while testing initialization

**Usage:**

<code-snippet name="UserQuery usage" lang="php">
$query = new UserQuery($repository);  // Constructor for DI
($query)()->byEmail('test@example.com')->first();  // Initialization via __invoke()
</code-snippet>

> **Note:** The `return clone $this;` in `__invoke()` prevents the builder from being shared between query instances. Without cloning, subsequent calls would modify the same builder instance.

## Implementation

### Basic Query Class

**Location**: `app/Legacy/Queries/LeadQuery.php`

<code-snippet name="LeadQuery" lang="php">
namespace App\Legacy\Queries;

use App\Legacy\Enums\LeadStatus;
use App\Legacy\Models\Lead;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class LeadQuery
{
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = Lead::query();

        return clone $this;
    }

    public function byEmail(string $email): self
    {
        $this->builder->where('email', $email);

        return $this;
    }

    public function bySsn(?string $ssn): self
    {
        $this->builder->where('ssn', $ssn);

        return $this;
    }

    public function status(LeadStatus $status): self
    {
        $this->builder->where('status', $status);

        return $this;
    }

    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?Lead
    {
        /** @var Lead|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, Lead>
     */
    public function get(): Collection
    {
        /** @var Collection<int, Lead> */
        return $this->builder->get();
    }
}
</code-snippet>

### Usage in Actions

<code-snippet name="FindLeadByEmail action usage" lang="php">
final readonly class FindLeadByEmail
{
    public function __construct(
        private LeadQuery $leadQuery,
    ) {}

    public function handle(string $email): ?Lead
    {
        return ($this->leadQuery)()
            ->byEmail($email)
            ->first();
    }
}
</code-snippet>

### Using DB Facade Query Builder

For raw queries without Eloquent models:

<code-snippet name="DailyMetricsQuery" lang="php">
namespace App\Modules\Analytics\Queries;

use Illuminate\Database\Query\Builder;

final class DailyMetricsQuery
{
    private Builder $builder;

    public function __construct()
    {
        $this->builder = \Illuminate\Support\Facades\DB::table('metrics');
    }

    public function forDate(\Carbon\Carbon $date): self
    {
        $this->builder->whereDate('created_at', $date);

        return $this;
    }

    public function byCountry(string $country): self
    {
        $this->builder->where('country', $country);

        return $this;
    }

    public function builder(): Builder
    {
        return $this->builder;
    }

    public function sum(string $column): int
    {
        return (int) $this->builder->sum($column);
    }
}
</code-snippet>

### Adapter Pattern for Query Extension

Extend base queries for specific use cases:

<code-snippet name="NewUsersOfLastWeekQuery" lang="php">
namespace App\Modules\Member\Queries;

use Illuminate\Database\Eloquent\Builder;

final class NewUsersOfLastWeekQuery
{
    public function __construct(
        private UserQuery $userQuery,
    ) {}

    public function builder(): Builder
    {
        return ($this->userQuery)()
            ->createdAfter(now()->subWeek())
            ->builder();
    }

    public function get(): \Illuminate\Database\Eloquent\Collection
    {
        return $this->builder()->get();
    }
}
</code-snippet>

## Testability

Query classes can be tested without database operations by testing the query builder:

<code-snippet name="LeadQueryTest" lang="php">
namespace Tests\Legacy\Unit\Queries;

use App\Legacy\Queries\LeadQuery;
use Tests\Legacy\LegacyTestCase;

final class LeadQueryTest extends LegacyTestCase
{
    public function test_by_email_filters_correctly(): void
    {
        $query = new LeadQuery();
        $builder = ($query)()->byEmail('test@example.com')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1);
        expect($wheres[0]['type'])->toBe('Basic');
        expect($wheres[0]['column'])->toBe('email');
        expect($wheres[0]['value'])->toBe('test@example.com');
    }
}
</code-snippet>

## Consequences

### Positive

- **Discoverability**: All queries for a model in one location
- **Testability**: Test query logic without database
- **Reusability**: Inject and compose queries for different use cases
- **Navigation**: Search finds both declaration and usage
- **Adapter Pattern**: Easy to extend base queries for specific needs
- **Separation of Concerns**: Read logic separate from models
- **IDE Support**: Clear method signatures and return types

### Negative

- **More Files**: One file per query type instead of methods on model
- **Learning Curve**: New pattern to learn for developers familiar with scopes
- **Migration Effort**: Existing scopes need to be refactored

=== .ai/database.migrations rules ===

# Database Migration Guidelines

- **Identifiers**: Use `uuid()` for primary keys instead of `id()` to ensure global uniqueness and better security
- **Column Order for CREATE TABLE**: ALWAYS use this exact order: `id()` first, then `timestamps()`, then all other columns
- **Column Order for ALTER TABLE**: Do NOT use `after()` method - simply add columns without position specification (using `after()` breaks PostgreSQL compatibility)
- **NEVER implement the `down()` method** - this application does not roll back migrations, always remove it
- Use `php artisan migrate:fresh --seed` to reset the database
- **NO default values in migrations** - default values are business logic, NOT database constraints
- Implement defaults in Model's `$attributes` property, Model's `booted()` method, Action classes, or Data Objects
- **ALWAYS use `foreignIdFor(Model::class)`** for foreign key columns
- Use the second parameter to customize column name: `foreignIdFor(User::class, 'invited_by_id')->constrained('users')`
- **NEVER add cascade constraints** - no `->onDelete('cascade')` or `->onUpdate('cascade')`
- Handle deletions explicitly in the application layer using Actions (cascading can lead to unintended data loss)
- When modifying a column, MUST include ALL attributes previously defined, otherwise they will be dropped

    <code-snippet name="Correct CREATE TABLE column order" lang="php">
        Schema::create('users', function (Blueprint $table) {
        $table->uuid()->primary;
        $table->timestamps();
        $table->string('name');
        $table->string('email')->unique();
        $table->boolean('is_active');
        });
    </code-snippet>

    <code-snippet name="Correct ALTER TABLE migration without after()" lang="php">
        Schema::table('users', function (Blueprint $table) {
        $table->string('phone')->nullable();
        // ✅ CORRECT - no after() method for PostgreSQL compatibility
        });
    </code-snippet>

    <code-snippet name="Correct migration structure without down()" lang="php">
        return new class extends Migration
        {
        public function up(): void
        {
        Schema::create('invitations', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('email');
        $table->foreignIdFor(User::class, 'invited_by_id')->constrained('users');
        $table->foreignIdFor(Role::class);
        $table->timestamp('accepted_at')->nullable();
        });
        }
        };
    </code-snippet>

    <code-snippet name="CORRECT - Default in Model attributes" lang="php">
        class User extends Model
        {
        protected $attributes = [
        'is_active' => true, // ✅ Simple defaults belong here
        ];
        }
    </code-snippet>

    <code-snippet name="CORRECT - Context-dependent default in Action" lang="php">
        class CreateUser
        {
        public function handle(string $email, string $name, ?int $roleId = null): User
        {
        return User::query()->create([
        'email' => $email,
        'name' => $name,
        'role_id' => $roleId ?? Role::query()->where('name', 'employee')->first()->id,
        // ✅ Business logic belongs in Actions
        ]);
        }
        }
    </code-snippet>

    <code-snippet name="Correct foreign keys without cascade" lang="php">
        Schema::create('invitations', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->foreignIdFor(User::class, 'invited_by_id')->constrained('users');
        // ✅ Explicit table name when column name differs
        $table->foreignIdFor(Role::class);
        // ✅ Auto-infers 'role_id' and 'roles' table
        // ❌ NO ->onDelete('cascade') or ->onUpdate('cascade')
        });
    </code-snippet>

    <code-snippet name="Column modification preserving all attributes" lang="php">
        Schema::table('users', function (Blueprint $table) {
        $table->string('email')->unique()->nullable()->change();
        // ✅ MUST include ALL previous attributes or they will be lost
        });
    </code-snippet>

=== .ai/general rules ===

# General Guidelines

Kasana is a household operations management app that helps individuals and families organize cleaning schedules and chores. It uses AI to generate personalized cleaning plans during onboarding, making setup fast and frictionless.
Domain: kasana.app
Target audience: Singles, couples, families, roommates — anyone managing a shared or solo living space.

- Don't include any superfluous PHP Annotations, except ones that start with `@` for typing variables.

=== .ai/tests rules ===

# Testing Guidelines

## General Testing Principles

- **Full test coverage required** - Test happy paths, failure paths, edge cases
- **All tests must pass before committing**
- use `composer test:lint` to check code style
- Use `composer test` to run all the test suite
- **ALWAYS use `test('description', function ():void { ... });` syntax** - NEVER use `it()`.
- **New tests must be added at the TOP of the file** - Don't append to the bottom

## Test Structure

### Flat Test Organization

**ALWAYS use flat structure** - NO nested subdirectories:
- ✅ Correct: `tests/Unit/Actions/CreateLocationTest.php`
- ❌ Wrong: `tests/Unit/Actions/Location/CreateLocationTest.php`
- Exception: Organizing by type is allowed (Models/, Actions/, Enums/)
- Exception: For multi-tenant applications, use Landlord/ and Tenant/ subdirectories under Feature/ and Browser/ to scope tests appropriately (e.g., tests/Feature/Tenant/UserProfileControllerTest.php).

### Test File Naming

- Test files end with `Test.php`
- Match the class being tested: `CreateLocation` → `CreateLocationTest`
- Place in appropriate directory: Unit/, Feature/, or Browser/

### Test Naming Convention

**ALWAYS use imperative mood for test names** - describe what the code does, not what "it" does:

    <code-snippet name="Imperative Mood Test Names" lang="php">
        // ✅ CORRECT - Imperative mood (commands)
        test('creates user with valid data', function (): void { ... });
        test('validates required email field', function (): void { ... });
        test('transforms arrays to JSON strings', function (): void { ... });
        test('handles null values correctly', function (): void { ... });
        test('preserves user id when updating', function (): void { ... });

        // ❌ WRONG - "It" statements
        test('it creates user with valid data', function (): void { ... });
        test('it validates required email field', function (): void { ... });
        test('it transforms arrays to JSON strings', function (): void { ... });
        test('it handles null values correctly', function (): void { ... });
    </code-snippet>

**Why imperative mood?**
- More concise and readable
- Matches Pest/PHPUnit conventions
- Focuses on behavior, not the subject
- Cleaner test output

## Dependency Injection in Tests

### Actions - Use Container Resolution with beforeEach

**ALWAYS resolve Actions from container** - NEVER use `new`:

    <code-snippet name="Action Test with beforeEach" lang="php">
        <?php

        use App\Actions\UpdateHousehold;
        use App\Data\UpdateHouseholdData;
        use App\Models\Household;

        beforeEach(function (): void {
            $this->updateHousehold = app(UpdateHousehold::class);
        });

        test('updates organization with all fields', function (): void {
            /** @var Household $household */
            $household = Household::factory()
                ->create();

            $data = UpdateHouseholdData::from([
                'name' => 'New Name',
            ]);

            $result = $this->updateHousehold->handle($organization, $data);

            expect($result->name)->toBe('New Name');
        });
        ?>
    </code-snippet>

❌ **WRONG - Don't use new:**
```php
test('updates organization', function (): void {
$action = new UpdateHousehold(); // ❌ Missing dependencies!
// ...
});
```

✅ **CORRECT - Use app() in beforeEach:**
```php
beforeEach(function (): void {
$this->updateHousehold = app(UpdateHousehold::class); // ✅ Container resolves dependencies
});
```

### Why Container Resolution?

1. **Automatic Dependency Injection** - Container resolves constructor dependencies
2. **Consistency** - Same resolution as production code
3. **Testing Real Behavior** - Tests actual dependency wiring
4. **Refactoring Safety** - Adding dependencies doesn't break tests

### Processors, Validators & Other Classes

**Same pattern applies to ALL container-resolved classes** (Processors, Validators, Services, etc.):

### Reusable Test Data in beforeEach

**If models, actions, or other resources are reused across multiple tests, ALWAYS define them in `beforeEach`:**

    <code-snippet name="Reusable Resources in beforeEach" lang="php">
        beforeEach(
        /**
        * @throws Throwable
        */
        function (): void {
        /** @var Country $country */
        $this->country = Country::factory()->createQuietly();

        /** @var CreateOffice $action */
        $this->action = app(CreateOffice::class);
        });

        test('creates office', function (): void {
        $data = CreateOfficeData::from([
        'country_id' => $this->country->id, // ✅ Reusing from beforeEach
        'name' => 'HQ',
        ]);

        $office = $this->action->handle($data); // ✅ Reusing from beforeEach

        expect($office->name)->toBe('HQ');
        });
    </code-snippet>

**When NOT to use beforeEach:**
- Data specific to a single test
- Variations that differ per test
- One-off test scenarios

## Test Conventions

### Type Hints & Exception Annotations

**ALWAYS type hint all variables and add @throws annotations before closures:**

```php
test('example',
/**
* @throws Throwable
*/
function (): void {  // ✅ @throws annotation BEFORE closure
/** @var User $user */  // ✅ Type hint
$user = User::factory()->createQuietly();

expect($user->id)->toBeInt();
});
```

**For `beforeEach` hooks:**
```php
beforeEach(
/**
* @throws Throwable
*/
function (): void {  // ✅ @throws annotation BEFORE closure
/** @var CreateOffice $action */
$this->action = app(CreateOffice::class);
});
```

**Why add @throws Throwable?**
- Tests can throw exceptions (database errors, validation failures, etc.)
- Makes exception handling explicit
- Helps static analysis tools understand test behavior
- Required for consistency across all test files
- **MUST be placed before the closure**, not before the test() or beforeEach() call

### Factory Methods

- **ALWAYS use `createQuietly()`** - Prevents events from firing
- **Use `fresh()`** for records from migrations/seeders
- **Pass data explicitly** - Don't rely on factory defaults in tests

    <code-snippet name="Factory Usage in Tests" lang="php">
        // Create models
        /** @var User $user */
        $user = User::factory()->createQuietly(['name' => 'Test']);

        // Retrieve seeded records
        /** @var Role $role */
        $role = Role::query()
        ->where('name', 'employee')
        ->first()
        ?->fresh();
    </code-snippet>

### Assertions

- **Chain expect() methods** for cleaner tests
- Use specific assertions: `assertOk()`, `assertForbidden()` not `assertStatus()`
- **Import all classes** - Never use fully qualified names inline

    <code-snippet name="Chained Expect" lang="php">
        expect($result->name)
        ->toBe('Test Name')
        ->and($result->email)
        ->toBe('test@example.com')
        ->and($result->active)
        ->toBeTrue();
    </code-snippet>

## Exception Testing

**Use Pest's `->throws()` method:**

    <code-snippet name="Exception Testing" lang="php">
        test('validates required field', function () {
        $data = [];

        CreateUserData::validateAndCreate($data);
        })->throws(ValidationException::class, 'email');
    </code-snippet>

❌ **WRONG - Don't wrap in expect():**
```php
expect(fn() => CreateUserData::validateAndCreate([]))
->toThrow(ValidationException::class); // ❌
```

## Authentication in Tests

**Use `$this->actingAs()`** for authentication:

```php
test('authorized user can access', function (): void {
/** @var User $user */
$user = User::factory()->createQuietly();
$user->assignRole('owner');

$this->actingAs($user);  // ✅ Correct

$response = $this->get(route('admin.settings'));

$response->assertOk();
});
```

## Browser Tests (Pest v4)

### Using visit()

**Use `visit()` function** (no `$this->`):

```php
test('page renders correctly', function (): void {
/** @var User $user */
$user = User::factory()->createQuietly();

$this->actingAs($user);

$page = visit('/dashboard');  // ✅ No $this->

$page->assertSee('Welcome');
});
```

### Global Configuration

- `RefreshDatabase` applied globally in `tests/Pest.php`
- Don't add `uses(RefreshDatabase::class)` in individual tests

## Test Organization

### New Tests First

**Place newly written tests at the TOP of the file:**

```php
// ✅ New test here
test('new feature works', function (): void {
// ...
});

// Existing tests below
test('existing feature works', function (): void {
// ...
});
```

### Running Tests

- To run style checks: `composer test:lint`.
- To run all tests: `composer test`.
- To run all tests in a file: `php artisan test --compact tests/Feature/ExampleTest.php`.
- To filter on a particular test name: `php artisan test --compact --filter=testName` (recommended after making a change to a related file).
- At the end of each work session, run the full test suite to ensure everything passes.

### Before Every Commit

**ALWAYS run:**
- `composer test:lint` to check code style
- `composer test` to run the full test suite

## Model Testing Requirements

### Mandatory Tests for Every Model

Every model test file MUST include these tests in this exact order:

#### 1. Basic Model Creation Test

```php
test('creates model name',
/**
* @throws Throwable
*/
function (): void {
/** @var ModelName $model */
$model = ModelName::factory()->createQuietly([
'some_field' => 'Some Value',
]);

expect($model->some_field)->toBe('Some Value')
->and($model->id)->toBeString()
->and($model->created_at)->toBeInstanceOf(\Carbon\CarbonImmutable::class);
});
```

#### 2. Relationship Tests (if applicable)

```php
test('belongs to parent model',
/**
* @throws Throwable
*/
function (): void {
/** @var ParentModel $parent */
$parent = ParentModel::factory()->createQuietly();

/** @var ChildModel $child */
$child = ChildModel::factory()->createQuietly([
'parent_id' => $parent->id,
]);

expect($child->parent)->toBeInstanceOf(ParentModel::class)
->and($child->parent->id)->toBe($parent->id);
});
```

#### 3. Cast Attributes Test

```php
test('casts attributes correctly',
/**
* @throws Throwable
*/
function (): void {
/** @var ModelName $model */
$model = ModelName::factory()->createQuietly();

expect($model->id)->toBeString()
->and($model->created_at)->toBeInstanceOf(\Carbon\CarbonImmutable::class)
->and($model->updated_at)->toBeInstanceOf(\Carbon\CarbonImmutable::class);
});
```

#### 4. UUID Test

```php
test('uses uuid for primary key',
/**
* @throws Throwable
*/
function (): void {
/** @var ModelName $model */
$model = ModelName::factory()->createQuietly();

expect($model->id)
->toBeString()
->toBeUuid();
});
```

#### 5. **CRITICAL: toArray() Field Order Test - MANDATORY FOR EVERY MODEL**

**THIS TEST IS REQUIRED FOR EVERY MODEL - NO EXCEPTIONS**

```php
test('to array has all fields in correct order',
/**
* @throws Throwable
*/
function (): void {
/** @var ModelName $model */
$model = ModelName::factory()->createQuietly()->refresh();

expect(array_keys($model->toArray()))
->toBe([
'id',
'created_at',
'updated_at',
'foreign_key_id',  // Foreign keys after timestamps
'regular_field_1',
'regular_field_2',
// ... all fields in database column order
]);
});
```

**Why this test is CRITICAL:**
- Ensures API responses are consistent
- Catches missing or extra fields in serialization
- Validates `$hidden`, `$visible`, and `$appends` properties
- Detects accidental exposure of sensitive fields
- **PREVENTS BREAKING CHANGES** in API contracts

**Field order in toArray():**
1. `id` (primary key)
2. `created_at`
3. `updated_at`
4. Foreign key fields
5. Regular fields (in database column order)

### Common Model Testing Mistakes

❌ **WRONG - Missing toArray() test:**
```php
test('uses uuid for primary key', function (): void { /* ... */ });
// END OF FILE - MISSING toArray() test!
```

✅ **CORRECT - All mandatory tests present:**
```php
test('creates model', function (): void { /* ... */ });
test('belongs to parent', function (): void { /* ... */ });
test('casts attributes correctly', function (): void { /* ... */ });
test('uses uuid for primary key', function (): void { /* ... */ });
test('to array has all fields in correct order', function (): void { /* ... */ }); // ✅ MUST BE LAST
```

❌ **WRONG - No refresh() before toArray():**
```php
$model = ModelName::factory()->createQuietly();
expect(array_keys($model->toArray()))->toBe([...]); // ❌ Missing refresh()
```

✅ **CORRECT - Always refresh() before toArray():**
```php
$model = ModelName::factory()->createQuietly()->refresh(); // ✅
expect(array_keys($model->toArray()))->toBe([...]);
```

=== .ai/wayfinder rules ===

# Wayfinder Guidelines

Laravel Wayfinder automatically generates TypeScript route helpers from your Laravel backend routes. **ALWAYS use Wayfinder-generated routes instead of hardcoded URL strings** in frontend code.

## Why Wayfinder?

1. **Type Safety** - TypeScript catches invalid routes at compile time
2. **Refactoring Safety** - Route changes in Laravel automatically update frontend
3. **Autocomplete** - IDE suggests available routes with documentation
4. **Single Source of Truth** - Routes defined once in Laravel, used everywhere
5. **No Manual Sync** - Route changes automatically propagate to frontend

## Route Generation

Wayfinder generates routes in two locations:

1. **Named Routes** (Recommended): `resources/js/routes/` - Organized by feature
2. **Controller-Based Routes**: `resources/js/actions/App/Http/Controllers/` - Organized by controller

**Prefer named routes** from `@/routes/` for consistency and better organization.

## Using Wayfinder Routes

### ✅ CORRECT - Use Wayfinder Routes

```tsx
import householdsRoutes from '@/routes/households';
import onboardingHouseholdType from '@/routes/onboarding/household-type';
import { logout } from '@/routes';

// In a component or hook
const switchHousehold = (id: string) => {
    router.patch(
        householdsRoutes.switch.url(),  // ✅ Type-safe route
        { household_id: id }
    );
};

const createHousehold = () => {
    router.visit(onboardingHouseholdType.create.url());  // ✅ Type-safe route
};

const handleLogout = () => {
    router.post(logout.url());  // ✅ Type-safe route
};
```

### ❌ WRONG - Hardcoded URL Strings

```tsx
// ❌ NEVER do this - hardcoded URLs
router.patch('/households/switch', { household_id: id });
router.visit('/onboarding/household-type');
router.post('/logout');
```

## Route Types

Wayfinder generates different methods for different HTTP verbs:

```tsx
// GET route
const url = someRoute.get.url();
// or shorthand
const url = someRoute.url();

// POST route
const url = someRoute.post.url();

// PATCH route  
const url = someRoute.patch.url();

// DELETE route
const url = someRoute.delete.url();

// PUT route
const url = someRoute.put.url();
```

## Routes with Parameters

For routes with parameters, pass them as arguments:

```tsx
import { show as showPost } from '@/routes/posts';

// Route: /posts/{post}
const url = showPost.url({ post: postId });

// With query parameters
const url = showPost.url({ 
    post: postId, 
    query: { filter: 'published' } 
});
```

## Routes with Query Parameters

Use `query` or `mergeQuery` options:

```tsx
// Replace query params
someRoute.url({ query: { page: 2, sort: 'name' } });

// Merge with existing query params
someRoute.url({ mergeQuery: { page: 2 } });
```

## Importing Routes

### Named Routes (Recommended)

```tsx
// Single route export
import { logout, dashboard } from '@/routes';

// Route group (default export)
import householdsRoutes from '@/routes/households';
import onboardingHouseholdType from '@/routes/onboarding/household-type';

// Named export from group
import { edit as userProfileEdit } from '@/routes/user-profile';
```

### Controller-Based Routes

```tsx
import HouseholdSelectorController from '@/actions/App/Http/Controllers/HouseholdSelectorController';

// Usage
const url = HouseholdSelectorController.update.url();
```

## Common Patterns

### Hook Usage

```tsx
import householdsRoutes from '@/routes/households';

export function useHousehold() {
    const switchHousehold = (id: string) => {
        router.patch(
            householdsRoutes.switch.url(),
            { household_id: id },
            { preserveState: false }
        );
    };
    
    return { switchHousehold };
}
```

### Component Usage

```tsx
import householdsRoutes from '@/routes/households';

export default function HouseholdSelector() {
    const handleSelect = (id: string) => {
        router.patch(householdsRoutes.switch.url(), { household_id: id });
    };
    
    return <button onClick={() => handleSelect(id)}>Switch</button>;
}
```

### Link Components

```tsx
import { Link } from '@inertiajs/react';
import { dashboard } from '@/routes';

<Link href={dashboard.url()}>Dashboard</Link>
```

## Regenerating Routes

Routes are automatically regenerated when you:
- Run `php artisan wayfinder:generate`
- Build your frontend (`npm run build` or `npm run dev`)

**Always regenerate routes after:**
- Adding new routes in `routes/web.php`
- Renaming routes
- Changing route parameters
- Modifying controller method names

## Testing Route Changes

1. **Backend Tests** - Use `route()` helper in Laravel tests
2. **Frontend Build** - TypeScript will catch invalid routes at compile time
3. **No Frontend Tests Needed** - Type safety ensures correctness

## Migration from Hardcoded URLs

When updating existing code:

1. Find hardcoded URLs: `grep -r "router\.\(visit\|post\|patch\)" resources/js`
2. Check if route exists: `ls resources/js/routes/`
3. Import the route
4. Replace hardcoded string with `.url()` call
5. Build frontend to verify: `npm run build`

## Troubleshooting

### Route not found

```tsx
// Error: Cannot find module '@/routes/foo'
import foo from '@/routes/foo';
```

**Solution**: Regenerate routes with `php artisan wayfinder:generate`

### Wrong HTTP method

```tsx
// Error: Property 'post' does not exist on type...
someRoute.post.url();  // Route is GET, not POST
```

**Solution**: Check route definition in `routes/web.php`, use correct HTTP method

### Missing route parameters

```tsx
// Error: Expected 1 argument but got 0
showPost.url();  // Missing {post} parameter
```

**Solution**: Pass required parameters: `showPost.url({ post: postId })`

## Best Practices

1. **Always use Wayfinder routes** - Never hardcode URLs
2. **Prefer named routes** - Use `@/routes/` over `@/actions/`
3. **Import at top** - Keep route imports with other imports
4. **Use descriptive imports** - `import { edit as userProfileEdit }` for clarity
5. **Regenerate frequently** - Run `wayfinder:generate` after route changes
6. **Check build** - Ensure `npm run build` succeeds before committing

## Examples from Codebase

See these files for reference:
- `resources/js/hooks/use-household.ts` - Hook using Wayfinder routes
- `resources/js/pages/household-selector/index.tsx` - Page using Wayfinder routes
- `resources/js/layouts/kasana-app-layout.tsx` - Layout using multiple Wayfinder routes

=== foundation rules ===

# Laravel Boost Guidelines

The Laravel Boost guidelines are specifically curated by Laravel maintainers for this application. These guidelines should be followed closely to ensure the best experience when building Laravel applications.

## Foundational Context

This application is a Laravel application and its main Laravel ecosystems package & versions are below. You are an expert with them all. Ensure you abide by these specific packages & versions.

- php - 8.4.17
- inertiajs/inertia-laravel (INERTIA) - v2
- laravel/fortify (FORTIFY) - v1
- laravel/framework (LARAVEL) - v12
- laravel/prompts (PROMPTS) - v0
- laravel/socialite (SOCIALITE) - v5
- laravel/wayfinder (WAYFINDER) - v0
- larastan/larastan (LARASTAN) - v3
- laravel/boost (BOOST) - v2
- laravel/mcp (MCP) - v0
- laravel/pail (PAIL) - v1
- laravel/pint (PINT) - v1
- pestphp/pest (PEST) - v4
- phpunit/phpunit (PHPUNIT) - v12
- rector/rector (RECTOR) - v2
- @inertiajs/react (INERTIA) - v2
- react (REACT) - v19
- tailwindcss (TAILWINDCSS) - v4
- @laravel/vite-plugin-wayfinder (WAYFINDER) - v0
- eslint (ESLINT) - v9
- prettier (PRETTIER) - v3

## Skills Activation

This project has domain-specific skills available. You MUST activate the relevant skill whenever you work in that domain—don't wait until you're stuck.

- `wayfinder-development` — Activates whenever referencing backend routes in frontend components. Use when importing from @/actions or @/routes, calling Laravel routes from TypeScript, or working with Wayfinder route functions.
- `pest-testing` — Tests applications using the Pest 4 PHP framework. Activates when writing tests, creating unit or feature tests, adding assertions, testing Livewire components, browser testing, debugging test failures, working with datasets or mocking; or when the user mentions test, spec, TDD, expects, assertion, coverage, or needs to verify functionality works.
- `inertia-react-development` — Develops Inertia.js v2 React client-side applications. Activates when creating React pages, forms, or navigation; using &lt;Link&gt;, &lt;Form&gt;, useForm, or router; working with deferred props, prefetching, or polling; or when user mentions React with Inertia, React pages, React forms, or React navigation.
- `tailwindcss-development` — Styles applications using Tailwind CSS v4 utilities. Activates when adding styles, restyling components, working with gradients, spacing, layout, flex, grid, responsive design, dark mode, colors, typography, or borders; or when the user mentions CSS, styling, classes, Tailwind, restyle, hero section, cards, buttons, or any visual/UI changes.
- `developing-with-fortify` — Laravel Fortify headless authentication backend development. Activate when implementing authentication features including login, registration, password reset, email verification, two-factor authentication (2FA/TOTP), profile updates, headless auth, authentication scaffolding, or auth guards in Laravel applications.

## Conventions

- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling files for the correct structure, approach, and naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts

- Do not create verification scripts or tinker when tests cover that functionality and prove they work. Unit and feature tests are more important.

## Application Structure & Architecture

- Stick to existing directory structure; don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling

- If the user doesn't see a frontend change reflected in the UI, it could mean they need to run `npm run build`, `npm run dev`, or `composer run dev`. Ask them.

## Documentation Files

- You must only create documentation files if explicitly requested by the user.

## Replies

- Be concise in your explanations - focus on what's important rather than explaining obvious details.

=== boost rules ===

# Laravel Boost

- Laravel Boost is an MCP server that comes with powerful tools designed specifically for this application. Use them.

## Artisan

- Use the `list-artisan-commands` tool when you need to call an Artisan command to double-check the available parameters.

## URLs

- Whenever you share a project URL with the user, you should use the `get-absolute-url` tool to ensure you're using the correct scheme, domain/IP, and port.

## Tinker / Debugging

- You should use the `tinker` tool when you need to execute PHP to debug code or query Eloquent models directly.
- Use the `database-query` tool when you only need to read from the database.
- Use the `database-schema` tool to inspect table structure before writing migrations or models.

## Reading Browser Logs With the `browser-logs` Tool

- You can read browser logs, errors, and exceptions using the `browser-logs` tool from Boost.
- Only recent browser logs will be useful - ignore old logs.

## Searching Documentation (Critically Important)

- Boost comes with a powerful `search-docs` tool you should use before trying other approaches when working with Laravel or Laravel ecosystem packages. This tool automatically passes a list of installed packages and their versions to the remote Boost API, so it returns only version-specific documentation for the user's circumstance. You should pass an array of packages to filter on if you know you need docs for particular packages.
- Search the documentation before making code changes to ensure we are taking the correct approach.
- Use multiple, broad, simple, topic-based queries at once. For example: `['rate limiting', 'routing rate limiting', 'routing']`. The most relevant results will be returned first.
- Do not add package names to queries; package information is already shared. For example, use `test resource table`, not `filament 4 test resource table`.

### Available Search Syntax

1. Simple Word Searches with auto-stemming - query=authentication - finds 'authenticate' and 'auth'.
2. Multiple Words (AND Logic) - query=rate limit - finds knowledge containing both "rate" AND "limit".
3. Quoted Phrases (Exact Position) - query="infinite scroll" - words must be adjacent and in that order.
4. Mixed Queries - query=middleware "rate limit" - "middleware" AND exact phrase "rate limit".
5. Multiple Queries - queries=["authentication", "middleware"] - ANY of these terms.

=== php rules ===

# PHP

- Always use curly braces for control structures, even for single-line bodies.

## Constructors

- Use PHP 8 constructor property promotion in `__construct()`.
    - `public function __construct(public GitHub $github) { }`
- Do not allow empty `__construct()` methods with zero parameters unless the constructor is private.

## Type Declarations

- Always use explicit return type declarations for methods and functions.
- Use appropriate PHP type hints for method parameters.

<!-- Explicit Return Types and Method Params -->
```php
protected function isAccessible(User $user, ?string $path = null): bool
{
    ...
}
```

## Enums

- Typically, keys in an Enum should be TitleCase. For example: `FavoritePerson`, `BestLake`, `Monthly`.

## Comments

- Prefer PHPDoc blocks over inline comments. Never use comments within the code itself unless the logic is exceptionally complex.

## PHPDoc Blocks

- Add useful array shape type definitions when appropriate.

=== herd rules ===

# Laravel Herd

- The application is served by Laravel Herd and will be available at: `https?://[kebab-case-project-dir].test`. Use the `get-absolute-url` tool to generate valid URLs for the user.
- You must not run any commands to make the site available via HTTP(S). It is always available through Laravel Herd.

=== tests rules ===

# Test Enforcement

- Every change must be programmatically tested. Write a new test or update an existing test, then run the affected tests to make sure they pass.
- Run the minimum number of tests needed to ensure code quality and speed. Use `php artisan test --compact` with a specific filename or filter.

=== inertia-laravel/core rules ===

# Inertia

- Inertia creates fully client-side rendered SPAs without modern SPA complexity, leveraging existing server-side patterns.
- Components live in `resources/js/pages` (unless specified in `vite.config.js`). Use `Inertia::render()` for server-side routing instead of Blade views.
- ALWAYS use `search-docs` tool for version-specific Inertia documentation and updated code examples.
- IMPORTANT: Activate `inertia-react-development` when working with Inertia client-side patterns.

=== inertia-laravel/v2 rules ===

# Inertia v2

- Use all Inertia features from v1 and v2. Check the documentation before making changes to ensure the correct approach.
- New features: deferred props, infinite scrolling (merging props + `WhenVisible`), lazy loading on scroll, polling, prefetching.
- When using deferred props, add an empty state with a pulsing or animated skeleton.

=== laravel/core rules ===

# Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list available Artisan commands using the `list-artisan-commands` tool.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the correct `--options` to ensure correct behavior.

## Database

- Always use proper Eloquent relationship methods with return type hints. Prefer relationship methods over raw queries or manual joins.
- Use Eloquent models and relationships before suggesting raw database queries.
- Avoid `DB::`; prefer `Model::query()`. Generate code that leverages Laravel's ORM capabilities rather than bypassing them.
- Generate code that prevents N+1 query problems by using eager loading.
- Use Laravel's query builder for very complex database operations.

### Model Creation

- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other things, using `list-artisan-commands` to check the available options to `php artisan make:model`.

### APIs & Eloquent Resources

- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you should follow existing application convention.

## Controllers & Validation

- Always create Form Request classes for validation rather than inline validation in controllers. Include both validation rules and custom error messages.
- Check sibling Form Requests to see if the application uses array or string based validation rules.

## Authentication & Authorization

- Use Laravel's built-in authentication and authorization features (gates, policies, Sanctum, etc.).

## URL Generation

- When generating links to other pages, prefer named routes and the `route()` function.

## Queues

- Use queued jobs for time-consuming operations with the `ShouldQueue` interface.

## Configuration

- Use environment variables only in configuration files - never use the `env()` function directly outside of config files. Always use `config('app.name')`, not `env('APP_NAME')`.

## Testing

- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit` to create a unit test. Most tests should be feature tests.

## Vite Error

- If you receive an "Illuminate\Foundation\ViteException: Unable to locate file in Vite manifest" error, you can run `npm run build` or ask the user to run `npm run dev` or `composer run dev`.

=== laravel/v12 rules ===

# Laravel 12

- CRITICAL: ALWAYS use `search-docs` tool for version-specific Laravel documentation and updated code examples.
- Since Laravel 11, Laravel has a new streamlined file structure which this project uses.

## Laravel 12 Structure

- In Laravel 12, middleware are no longer registered in `app/Http/Kernel.php`.
- Middleware are configured declaratively in `bootstrap/app.php` using `Application::configure()->withMiddleware()`.
- `bootstrap/app.php` is the file to register middleware, exceptions, and routing files.
- `bootstrap/providers.php` contains application specific service providers.
- The `app\Console\Kernel.php` file no longer exists; use `bootstrap/app.php` or `routes/console.php` for console configuration.
- Console commands in `app/Console/Commands/` are automatically available and do not require manual registration.

## Database

- When modifying a column, the migration must include all of the attributes that were previously defined on the column. Otherwise, they will be dropped and lost.
- Laravel 12 allows limiting eagerly loaded records natively, without external packages: `$query->latest()->limit(10);`.

### Models

- Casts can and likely should be set in a `casts()` method on a model rather than the `$casts` property. Follow existing conventions from other models.

=== wayfinder/core rules ===

# Laravel Wayfinder

Wayfinder generates TypeScript functions for Laravel routes. Import from `@/actions/` (controllers) or `@/routes/` (named routes).

- IMPORTANT: Activate `wayfinder-development` skill whenever referencing backend routes in frontend components.
- Invokable Controllers: `import StorePost from '@/actions/.../StorePostController'; StorePost()`.
- Parameter Binding: Detects route keys (`{post:slug}`) — `show({ slug: "my-post" })`.
- Query Merging: `show(1, { mergeQuery: { page: 2, sort: null } })` merges with current URL, `null` removes params.
- Inertia: Use `.form()` with `<Form>` component or `form.submit(store())` with useForm.

=== pint/core rules ===

# Laravel Pint Code Formatter

- You must run `vendor/bin/pint --dirty --format agent` before finalizing changes to ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test --format agent`, simply run `vendor/bin/pint --format agent` to fix any formatting issues.

=== pest/core rules ===

## Pest

- This project uses Pest for testing. Create tests: `php artisan make:test --pest {name}`.
- Run tests: `php artisan test --compact` or filter: `php artisan test --compact --filter=testName`.
- Do NOT delete tests without approval.
- CRITICAL: ALWAYS use `search-docs` tool for version-specific Pest documentation and updated code examples.
- IMPORTANT: Activate `pest-testing` every time you're working with a Pest or testing-related task.

=== inertia-react/core rules ===

# Inertia + React

- IMPORTANT: Activate `inertia-react-development` when working with Inertia React client-side patterns.

=== tailwindcss/core rules ===

# Tailwind CSS

- Always use existing Tailwind conventions; check project patterns before adding new ones.
- IMPORTANT: Always use `search-docs` tool for version-specific Tailwind CSS documentation and updated code examples. Never rely on training data.
- IMPORTANT: Activate `tailwindcss-development` every time you're working with a Tailwind CSS or styling-related task.

=== laravel/fortify rules ===

# Laravel Fortify

- Fortify is a headless authentication backend that provides authentication routes and controllers for Laravel applications.
- IMPORTANT: Always use the `search-docs` tool for detailed Laravel Fortify patterns and documentation.
- IMPORTANT: Activate `developing-with-fortify` skill when working with Fortify authentication features.

</laravel-boost-guidelines>
