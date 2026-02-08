# Quick Fix Checklist - kasana-app-layout.tsx

**File:** `resources/js/layouts/kasana-app-layout.tsx`

---

## ☑️ Changes Needed (7 total)

### 1. Add import at top of file

```typescript
import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
```

### 2. Line ~95 - Add memberCount

```typescript
memberCount: 1,
```

### 3. Line ~102 - Add memberCount

```typescript
memberCount: 1,
```

### 4. Line ~154 - Change user to currentUser

```typescript
currentUser = { user };
```

### 5. Line ~174 - Change user to currentUser

```typescript
currentUser = { user };
```

### 6. Lines ~181-187 - Remove FAB props from BottomTabBar & add FAB component

```typescript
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

### 7. Line ~200 - Change user to currentUser

```typescript
currentUser = { user };
```

---

## ✅ Verify

```bash
npx tsc --noEmit    # Should show 0 errors
npm run test:lint   # Should pass
npm run dev         # Test in browser
```

---

## 🎯 Result

All 6 TypeScript errors should be fixed, plus FAB will now render on mobile.
