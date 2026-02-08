# Household Layout Fixes - Implementation Plan

**Date:** 2026-02-08  
**Status:** ⚠️ BLOCKED - TypeScript errors must be fixed first

---

## 🚨 CRITICAL: TypeScript Errors to Fix First

Before implementing the HouseholdCreationLayout changes, we have **6 TypeScript errors** in `kasana-app-layout.tsx` that must be resolved:

### Error Summary

**File:** `resources/js/layouts/kasana-app-layout.tsx`

#### Error 1-2: Household Type Mismatch (Lines 91, 98)

```
error TS2322: Type '{ id: string; name: string; isCurrent: boolean; }[]' is not assignable to type 'Household[]'.
Property 'memberCount' is missing in type '{ id: string; name: string; isCurrent: boolean; }' but required in type 'Household'.
```

**Issue:** Mock households data doesn't include `memberCount` property required by `Household` type.

**Location:**

- Line 91: `households` array prop
- Line 98: `currentHousehold` object prop

**Fix Required:** Add `memberCount` to mock data:

```typescript
// BEFORE:
const mockHouseholds = [
    { id: '1', name: 'Home', isCurrent: true },
    { id: '2', name: 'Beach House', isCurrent: false },
];

// AFTER:
const mockHouseholds = [
    { id: '1', name: 'Home', isCurrent: true, memberCount: 1 },
    { id: '2', name: 'Beach House', isCurrent: false, memberCount: 1 },
];
```

#### Error 3: MainNav Props Mismatch (Line 154)

```
error TS2322: Type '{ user: User; currentPath: string; ... }' is not assignable to type 'IntrinsicAttributes & MainNavProps'.
Property 'user' does not exist on type 'IntrinsicAttributes & MainNavProps'.
```

**Issue:** `MainNav` component doesn't accept `user` prop (and possibly others).

**Investigation Needed:**

1. Check `MainNav` props interface in `resources/js/components/organisms/MainNav.tsx`
2. Verify which props are actually supported
3. Update `kasana-app-layout.tsx` to pass correct props

#### Error 4: MobileHeader Props Mismatch (Line 174)

```
error TS2322: Type '{ title: string; user: User; ... }' is not assignable to type 'IntrinsicAttributes & MobileHeaderProps'.
Property 'user' does not exist on type 'IntrinsicAttributes & MobileHeaderProps'.
```

**Issue:** `MobileHeader` component doesn't accept `user` prop.

**Investigation Needed:**

1. Check `MobileHeader` props interface in `resources/js/components/organisms/MobileHeader.tsx`
2. Determine if `user` should be added or if it's not needed
3. Update prop passing accordingly

#### Error 5: BottomTabBar Props Mismatch (Line 184)

```
error TS2322: Type '{ currentPath: string; onNavigate: ...; showFab: boolean; ... }' is not assignable to type 'IntrinsicAttributes & BottomTabBarProps'.
Property 'showFab' does not exist on type 'IntrinsicAttributes & BottomTabBarProps'.
```

**Issue:** `BottomTabBar` component doesn't accept `showFab`, `onFabClick`, or `fabLabel` props.

**Investigation Needed:**

1. Check `BottomTabBar` props interface
2. FAB is handled separately in layout - these props shouldn't be passed to BottomTabBar
3. Remove these props from BottomTabBar component call

#### Error 6: MainNavHorizontal Props Mismatch (Line 200)

```
error TS2322: Type '{ user: User; currentPath: string; ... }' is not assignable to type 'IntrinsicAttributes & MainNavHorizontalProps'.
Property 'user' does not exist on type 'IntrinsicAttributes & MainNavHorizontalProps'.
```

**Issue:** `MainNavHorizontal` component doesn't accept `user` prop.

**Investigation Needed:**

1. Check `MainNavHorizontal` props interface
2. Verify correct props to pass
3. Update layout accordingly

---

## 🔍 Investigation Complete - Root Cause Analysis

### Findings

#### 1. Household Type Definition

**Location:** `resources/js/components/organisms/HouseholdSwitcher.tsx` (lines 38-43)

```typescript
export interface Household {
    id: string;
    name: string;
    memberCount: number; // ← REQUIRED but MISSING in mock data
    isCurrent: boolean;
}
```

#### 2. Component Prop Interfaces Analysis

**MainNav.tsx (lines 50-67):**

```typescript
export interface MainNavProps {
    currentPath: string;
    onNavigate: (path: string) => void;
    households: Household[];
    onSwitchHousehold: (householdId: string) => void;
    onCreateHousehold: () => void;
    currentUser: User; // ✅ Accepts currentUser (not "user")
    onUserAction: (action: string) => void;
    className?: string;
}
```

**MainNavHorizontal.tsx (lines 36-53):**

```typescript
export interface MainNavHorizontalProps {
    currentPath: string;
    onNavigate: (path: string) => void;
    households: Household[];
    onSwitchHousehold: (householdId: string) => void;
    onCreateHousehold: () => void;
    currentUser: User; // ✅ Accepts currentUser (not "user")
    onUserAction: (action: string) => void;
    className?: string;
}
```

**MobileHeader.tsx (lines 33-48):**

```typescript
export interface MobileHeaderProps {
    title: string;
    households?: Household[];
    currentHouseholdId?: string;
    currentUser: User; // ✅ Accepts currentUser (not "user")
    onSwitchHousehold?: (householdId: string) => void;
    onUserAction: (action: 'profile' | 'settings' | 'logout') => void;
    className?: string;
}
```

**BottomTabBar.tsx (lines 40-47):**

```typescript
export interface BottomTabBarProps {
    currentPath: string;
    onNavigate: (path: string) => void;
    className?: string;
    // ❌ NO showFab, onFabClick, or fabLabel props!
}
```

### Root Causes Identified

1. **Error 1-2: Missing `memberCount` in mock data**
    - Lines 91-96, 98-104 in kasana-app-layout.tsx
    - Mock data maps households without `memberCount` property
    - **Fix:** Add `memberCount` to mapped objects

2. **Error 3, 4, 6: Wrong prop name `user` instead of `currentUser`**
    - Lines 154, 174, 200 in kasana-app-layout.tsx
    - Components expect `currentUser`, layout passes `user`
    - **Fix:** Change `user={user}` to `currentUser={user}` in all 3 locations

3. **Error 5: Invalid props passed to BottomTabBar**
    - Lines 184-186 in kasana-app-layout.tsx
    - BottomTabBar doesn't accept `showFab`, `onFabClick`, or `fabLabel`
    - FAB is rendered separately, not by BottomTabBar
    - **Fix:** Remove these props from BottomTabBar call

### Fix Strategy: Option B (Remove Invalid Props + Fix Mock Data)

**Changes needed in `kasana-app-layout.tsx`:**

1. **Lines 91-96** - Add `memberCount` to mapped households:

    ```typescript
    const mappedHouseholds: Household[] =
        households?.map((h) => ({
            id: h.id,
            name: h.name,
            memberCount: 1, // ADD THIS
            isCurrent: h.isCurrent ?? false,
        })) ?? [];
    ```

2. **Lines 98-104** - Add `memberCount` to current household:

    ```typescript
    const mappedCurrentHousehold: Household | null = currentHousehold
        ? {
              id: currentHousehold.id,
              name: currentHousehold.name,
              memberCount: 1, // ADD THIS
              isCurrent: true,
          }
        : null;
    ```

3. **Line 154** - Fix prop name for MainNav:

    ```typescript
    <MainNav
        currentUser={user}  // CHANGE from "user"
        currentPath={currentPath}
        onNavigate={handleNavigate}
        households={mappedHouseholds}
        onSwitchHousehold={handleHouseholdSwitch}
        onCreateHousehold={createHousehold}
        onUserAction={handleUserAction}
    />
    ```

4. **Line 174** - Fix prop name for MobileHeader:

    ```typescript
    <MobileHeader
        title={title}
        currentUser={user}  // CHANGE from "user"
        currentHousehold={mappedCurrentHousehold}
        onUserAction={handleUserAction}
    />
    ```

5. **Lines 181-187** - Remove invalid props from BottomTabBar:

    ```typescript
    <BottomTabBar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        // REMOVE: showFab, onFabClick, fabLabel
    />
    ```

6. **Line 200** - Fix prop name for MainNavHorizontal:
    ```typescript
    <MainNavHorizontal
        currentUser={user}  // CHANGE from "user"
        currentPath={currentPath}
        onNavigate={handleNavigate}
        households={mappedHouseholds}
        currentHousehold={mappedCurrentHousehold}
        onHouseholdSwitch={handleHouseholdSwitch}
        onCreateHousehold={createHousehold}
        onUserAction={handleUserAction}
    />
    ```

### Additional Issue Found

**Note:** The layout currently doesn't render the FAB at all! After removing FAB props from BottomTabBar, we need to add FAB rendering in the mobile layout section.

Add after `<BottomTabBar />` (around line 187):

```typescript
{showFab && (
    <FloatingActionButton
        onClick={handleFabClick}
        label={fabLabel}
    />
)}
```

---

## 📋 Original Plan: HouseholdCreationLayout Fixes

**NOTE:** This should be implemented AFTER fixing the TypeScript errors above.

### 🎯 Goal

Restructure `HouseholdCreationLayout` to match the `kasana-registration.jsx` prototype exactly:

- ✅ Remove logo from header
- ✅ Add visual ProgressBar component
- ✅ Left-align all text (no centering)
- ✅ Use full-height layout with `flex-1` content
- ✅ Ensure full-width options (no multi-column grids)
- ✅ Responsive max-width behavior

---

### 📝 Implementation Steps

#### **Step 1: Update HouseholdCreationLayout Component**

**File:** `resources/js/layouts/household-creation-layout.tsx`

**Changes:**

1. **Import ProgressBar:**

    ```typescript
    import { ProgressBar } from '@/components/molecules/ProgressBar';
    ```

2. **Update Props Interface:**

    ```typescript
    interface HouseholdCreationLayoutProps {
        title?: string;
        description?: string;
        showBack?: boolean;
        onBack?: () => void;
        currentStep?: number; // NEW
        totalSteps?: number; // NEW
        children: React.ReactNode;
    }
    ```

    - Remove `progress?: string;` prop
    - Add `currentStep` and `totalSteps` props

3. **Restructure Layout:**
    - Remove sticky header with logo
    - Add header with back button, step text, and spacer (matching prototype structure)
    - Add ProgressBar after header
    - Remove `text-center` from title/description section
    - Apply responsive max-width to content area only: `w-full md:mx-auto md:max-w-2xl`
    - Use `flex-1` on content wrapper to fill height

4. **Exact Spacing (from prototype):**
    - Header → Progress: `mb-2`
    - Progress → Title: `mb-8`
    - Title → Content: `mb-6`

5. **ArrowLeft Icon:**
    - Use `text-stone-400` (matching prototype color)

6. **Expected Structure:**

```tsx
<div className="flex min-h-screen flex-col bg-stone-950 p-6">
    {/* Header */}
    <div className="mb-2 flex items-center justify-between">
        {showBack && (
            <button onClick={onBack} className="flex items-center gap-2">
                <Icon name="arrow-left" className="h-5 w-5 text-stone-400" />
            </button>
        )}
        {currentStep && totalSteps && (
            <Text variant="body-sm" className="text-stone-400">
                Step {currentStep} of {totalSteps}
            </Text>
        )}
        {showBack ? <div className="w-10" /> : <div />}
    </div>

    {/* Progress Bar */}
    {currentStep && totalSteps && (
        <div className="mb-8">
            <ProgressBar current={currentStep} total={totalSteps} />
        </div>
    )}

    {/* Title + Description - LEFT ALIGNED */}
    {title && (
        <div className="mb-6">
            <Heading level={2} className="mb-2">
                {title}
            </Heading>
            {description && (
                <Text variant="body" className="text-stone-400">
                    {description}
                </Text>
            )}
        </div>
    )}

    {/* Content - flex-1, responsive max-width */}
    <div className="flex w-full flex-1 flex-col md:mx-auto md:max-w-2xl">
        {children}
    </div>
</div>
```

#### **Step 2: Update Storybook Stories**

**File:** `resources/js/layouts/household-creation-layout.stories.tsx`

**Changes for all 6 stories:**

1. **Default Story:**
    - No changes to props (no progress shown)

2. **WithProgress Story:**

    ```typescript
    currentStep: 2,
    totalSteps: 3
    ```

3. **NoBackButton Story:**
    - Keep as-is (no progress)

4. **FormExample Story:**
    - Change progress: `currentStep: 1, totalSteps: 5`
    - **CRITICAL:** Remove grid layout from options:
        ```typescript
        // BEFORE: <div className="grid gap-4 sm:grid-cols-2">
        // AFTER: <div className="space-y-3">
        ```
    - Ensure all cards are full-width

5. **LongContent Story:**
    - Change progress: `currentStep: 3, totalSteps: 3`

6. **WithButtons Story:**
    - Change progress: `currentStep: 1, totalSteps: 4`

#### **Step 3: Update household-create.tsx Page**

**File:** `resources/js/pages/household-create.tsx`

**Changes:**

```typescript
<HouseholdCreationLayout
    title="Create a new household"
    description="Give your household a name and we'll help you get started"
    showBack
    onBack={() => router.visit(route('dashboard'))}
    currentStep={1}    // CHANGED
    totalSteps={3}     // CHANGED
>
```

**Ensure content uses proper spacing:**

- Form inputs in `space-y-4` container
- All inputs use `className="w-full"`
- Buttons at bottom (children handle this)

---

### ✅ Validation Checklist

After implementation, verify:

**Visual Checks:**

- [ ] No logo in header
- [ ] Visual ProgressBar displays (not just text)
- [ ] Title is left-aligned
- [ ] Description is left-aligned
- [ ] Step text ("Step X of Y") is in header, centered between back button and spacer
- [ ] Options display in single-column vertical layout (no grids)
- [ ] Mobile: Full-width content
- [ ] Desktop: Content centered with `max-w-2xl`
- [ ] ArrowLeft icon uses `text-stone-400`

**Layout Checks:**

- [ ] Content area uses `flex-1` to fill height
- [ ] Spacing matches prototype: mb-2, mb-8, mb-6
- [ ] Buttons appear at bottom of content area
- [ ] Back button and spacer properly balance header

**Technical Checks:**

- [ ] TypeScript compiles: `npx tsc --noEmit`
- [ ] Lint passes: `npm run test:lint`
- [ ] All 6 Storybook stories render correctly
- [ ] FormExample story shows single-column layout
- [ ] household-create.tsx page works in browser

**Storybook Testing:**

- [ ] Run `npm run storybook`
- [ ] Check "Layouts/HouseholdCreationLayout" section
- [ ] Verify all 6 stories work
- [ ] Test responsive behavior (resize browser)

---

### 📁 Files to Modify

**Phase 1: Fix TypeScript Errors**

1. ✏️ `resources/js/layouts/kasana-app-layout.tsx` - **7 changes needed**
    - Add `memberCount: 1` to mappedHouseholds (line ~95)
    - Add `memberCount: 1` to mappedCurrentHousehold (line ~102)
    - Change `user=` to `currentUser=` in MainNav (line ~154)
    - Change `user=` to `currentUser=` in MobileHeader (line ~174)
    - Remove FAB props from BottomTabBar (lines ~184-186)
    - Change `user=` to `currentUser=` in MainNavHorizontal (line ~200)
    - Add FAB rendering after BottomTabBar (after line ~187)

**Phase 2: HouseholdCreationLayout Fixes**

1. ✏️ `resources/js/layouts/household-creation-layout.tsx` (main component)
2. ✏️ `resources/js/layouts/household-creation-layout.stories.tsx` (6 stories)
3. ✏️ `resources/js/pages/household-create.tsx` (example page)

### 🛠️ Detailed Code Changes for Phase 1

#### Change 1 & 2: Add `memberCount` to household mappings

**Location:** Lines 91-104

```typescript
// BEFORE:
const mappedHouseholds: Household[] =
    households?.map((h) => ({
        id: h.id,
        name: h.name,
        isCurrent: h.isCurrent ?? false,
    })) ?? [];

const mappedCurrentHousehold: Household | null = currentHousehold
    ? {
          id: currentHousehold.id,
          name: currentHousehold.name,
          isCurrent: true,
      }
    : null;

// AFTER:
const mappedHouseholds: Household[] =
    households?.map((h) => ({
        id: h.id,
        name: h.name,
        memberCount: 1, // ← ADD THIS
        isCurrent: h.isCurrent ?? false,
    })) ?? [];

const mappedCurrentHousehold: Household | null = currentHousehold
    ? {
          id: currentHousehold.id,
          name: currentHousehold.name,
          memberCount: 1, // ← ADD THIS
          isCurrent: true,
      }
    : null;
```

#### Change 3: Fix MainNav prop name

**Location:** Line ~154

```typescript
// BEFORE:
<MainNav
    user={user}

// AFTER:
<MainNav
    currentUser={user}
```

#### Change 4: Fix MobileHeader prop name

**Location:** Line ~174

```typescript
// BEFORE:
<MobileHeader
    title={title}
    user={user}

// AFTER:
<MobileHeader
    title={title}
    currentUser={user}
```

#### Change 5: Remove invalid BottomTabBar props

**Location:** Lines ~181-187

```typescript
// BEFORE:
<BottomTabBar
    currentPath={currentPath}
    onNavigate={handleNavigate}
    showFab={showFab}
    onFabClick={handleFabClick}
    fabLabel={fabLabel}
/>

// AFTER:
<BottomTabBar
    currentPath={currentPath}
    onNavigate={handleNavigate}
/>
```

#### Change 6: Fix MainNavHorizontal prop name

**Location:** Line ~200

```typescript
// BEFORE:
<MainNavHorizontal
    user={user}

// AFTER:
<MainNavHorizontal
    currentUser={user}
```

#### Change 7: Add FAB rendering in mobile layout

**Location:** After line ~187 (after BottomTabBar, before closing `</div>`)

```typescript
// ADD THIS (after BottomTabBar):
{showFab && (
    <FloatingActionButton
        onClick={handleFabClick}
        label={fabLabel}
    />
)}
```

**Note:** You'll also need to import FloatingActionButton at the top:

```typescript
import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
```

---

## 🎯 Execution Order

1. **FIRST:** Fix TypeScript errors in kasana-app-layout.tsx
    - Read component prop interfaces
    - Update mock data to include `memberCount`
    - Fix prop passing to all components
    - Verify: `npx tsc --noEmit` passes

2. **SECOND:** Implement HouseholdCreationLayout changes
    - Update component structure
    - Update Storybook stories
    - Update example page
    - Verify: Storybook + browser testing

3. **THIRD:** Full validation
    - Run lint: `npm run test:lint`
    - Run TypeScript check: `npx tsc --noEmit`
    - Test in Storybook
    - Test in browser

---

## 📊 Progress Tracker

- [x] Session context captured
- [x] TypeScript errors documented
- [ ] TypeScript errors fixed
- [ ] HouseholdCreationLayout updated
- [ ] Storybook stories updated
- [ ] Example page updated
- [ ] All tests passing
- [ ] Ready for Day 9 work

---

## 🔗 References

- **Prototype:** `specs/plans/prototypes/kasana-registration.jsx` (lines 422-471)
- **Session Summary:** See top of this document
- **Related Components:** ProgressBar, MainNav, MainNavHorizontal, MobileHeader, BottomTabBar
