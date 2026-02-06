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

@verbatim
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
@endverbatim

**Benefits:**
1. **Constructor reserved for dependencies** - Can inject repositories, services, or other queries
2. **Adapter pattern support** - Base queries can be injected and extended
3. **Clear separation** - Construction vs initialization are distinct concerns
4. **Testability** - Easy to mock dependencies in constructor while testing initialization

**Usage:**

@verbatim
<code-snippet name="UserQuery usage" lang="php">
$query = new UserQuery($repository);  // Constructor for DI
($query)()->byEmail('test@example.com')->first();  // Initialization via __invoke()
</code-snippet>
@endverbatim

> **Note:** The `return clone $this;` in `__invoke()` prevents the builder from being shared between query instances. Without cloning, subsequent calls would modify the same builder instance.

## Implementation

### Basic Query Class

**Location**: `app/Legacy/Queries/LeadQuery.php`

@verbatim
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
@endverbatim

### Usage in Actions

@verbatim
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
@endverbatim

### Using DB Facade Query Builder

For raw queries without Eloquent models:

@verbatim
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
@endverbatim

### Adapter Pattern for Query Extension

Extend base queries for specific use cases:

@verbatim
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
@endverbatim

## Testability

Query classes can be tested without database operations by testing the query builder:

@verbatim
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
@endverbatim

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
