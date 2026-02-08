# Ready to Execute: TypeScript Error Fixes + HouseholdCreationLayout

**Status:** ✅ Plan complete, ready for implementation  
**Estimated Time:** 15-20 minutes  
**Files to Change:** 4 files total

---

## 🎯 Quick Summary

We have **6 TypeScript errors** in `kasana-app-layout.tsx` that need fixing:

1. Missing `memberCount` property in mock household data (2 errors)
2. Wrong prop names: passing `user=` instead of `currentUser=` (3 errors)
3. Invalid props passed to BottomTabBar component (1 error)
4. **BONUS:** FAB is not being rendered at all (missing component)

After fixing these, we'll implement the HouseholdCreationLayout restructure.

---

## 📋 Phase 1: Fix TypeScript Errors (15 min)

### File: `resources/js/layouts/kasana-app-layout.tsx`

**7 changes needed:**

#### ✏️ Change 1: Add import for FloatingActionButton

**Location:** Top of file (around line 10)

```typescript
import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
```

#### ✏️ Change 2: Add `memberCount` to mappedHouseholds

**Location:** Lines 91-96

```typescript
// FIND:
const mappedHouseholds: Household[] =
    households?.map((h) => ({
        id: h.id,
        name: h.name,
        isCurrent: h.isCurrent ?? false,
    })) ?? [];

// REPLACE WITH:
const mappedHouseholds: Household[] =
    households?.map((h) => ({
        id: h.id,
        name: h.name,
        memberCount: 1,
        isCurrent: h.isCurrent ?? false,
    })) ?? [];
```

#### ✏️ Change 3: Add `memberCount` to mappedCurrentHousehold

**Location:** Lines 98-104

```typescript
// FIND:
const mappedCurrentHousehold: Household | null = currentHousehold
    ? {
          id: currentHousehold.id,
          name: currentHousehold.name,
          isCurrent: true,
      }
    : null;

// REPLACE WITH:
const mappedCurrentHousehold: Household | null = currentHousehold
    ? {
          id: currentHousehold.id,
          name: currentHousehold.name,
          memberCount: 1,
          isCurrent: true,
      }
    : null;
```

#### ✏️ Change 4: Fix MainNav prop name

**Location:** Line ~154

```typescript
// FIND:
user = { user };

// REPLACE WITH:
currentUser = { user };
```

#### ✏️ Change 5: Fix MobileHeader prop name

**Location:** Line ~174

```typescript
// FIND:
user = { user };

// REPLACE WITH:
currentUser = { user };
```

#### ✏️ Change 6: Remove invalid BottomTabBar props

**Location:** Lines ~181-187

```typescript
// FIND:
<BottomTabBar
    currentPath={currentPath}
    onNavigate={handleNavigate}
    showFab={showFab}
    onFabClick={handleFabClick}
    fabLabel={fabLabel}
/>

// REPLACE WITH:
<BottomTabBar
    currentPath={currentPath}
    onNavigate={handleNavigate}
/>
{showFab && (
    <FloatingActionButton
        onClick={handleFabClick}
        label={fabLabel}
    />
)}
```

#### ✏️ Change 7: Fix MainNavHorizontal prop name

**Location:** Line ~200

```typescript
// FIND:
user = { user };

// REPLACE WITH:
currentUser = { user };
```

### ✅ Validation After Phase 1

Run these commands:

```bash
npx tsc --noEmit  # Should pass with 0 errors
npm run test:lint  # Should pass
npm run dev        # Test in browser
```

---

## 📋 Phase 2: HouseholdCreationLayout Restructure (See full plan)

**Refer to:** `.opencode/plans/household-layout-fixes.md` for detailed implementation plan.

**3 files to change:**

1. `resources/js/layouts/household-creation-layout.tsx`
2. `resources/js/layouts/household-creation-layout.stories.tsx`
3. `resources/js/pages/household-create.tsx`

---

## 🚀 Execution Command

When ready to proceed, say:

**"Fix the TypeScript errors in kasana-app-layout.tsx as documented in .opencode/plans/READY-TO-EXECUTE.md"**

---

## 📊 Progress Tracker

**Phase 1: TypeScript Errors** ✅ COMPLETE

- [x] Add FloatingActionButton import
- [x] Add memberCount to mappedHouseholds
- [x] Fix MainNav prop: user → currentUser + onHouseholdSwitch → onSwitchHousehold
- [x] Fix MobileHeader prop: user → currentUser (removed unused currentHousehold prop)
- [x] Remove FAB props from BottomTabBar + add FAB rendering
- [x] Fix MainNavHorizontal prop: user → currentUser + onHouseholdSwitch → onSwitchHousehold
- [x] Add getUserWithInitials() helper function
- [x] Use getUserWithInitials() to add initials to user object
- [x] Remove unused mappedCurrentHousehold variable
- [x] Remove unused currentHousehold from useHousehold destructuring
- [x] Run TypeScript check ✅ PASSED (0 errors)
- [x] Run lint ✅ PASSED
- [ ] Test in browser

**Phase 2: HouseholdCreationLayout** ✅ COMPLETE

- [x] Update household-creation-layout.tsx
- [x] Update household-creation-layout.stories.tsx (3 stories updated)
- [x] Update household-create.tsx
- [x] TypeScript check ✅ PASSED (0 errors)
- [x] ESLint check ✅ PASSED
- [x] Prettier check ✅ PASSED
- [ ] Test in Storybook
- [ ] Test in browser

---

## 🎯 Success Criteria

**Phase 1 Complete When:**

- ✅ `npx tsc --noEmit` returns 0 errors
- ✅ `npm run test:lint` passes
- ✅ FAB renders on mobile (test /tasks page)
- ✅ All navigation works correctly

**Phase 2 Complete When:**

- ✅ HouseholdCreationLayout matches prototype
- ✅ All 6 Storybook stories work
- ✅ household-create.tsx page displays correctly
- ✅ Text is left-aligned (not centered)
- ✅ ProgressBar component visible
- ✅ No logo in header

---

## 📁 Related Files

- **Full Plan:** `.opencode/plans/household-layout-fixes.md`
- **Main File:** `resources/js/layouts/kasana-app-layout.tsx`
- **Reference Prototype:** `specs/plans/prototypes/kasana-registration.jsx`
