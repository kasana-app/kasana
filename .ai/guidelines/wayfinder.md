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
