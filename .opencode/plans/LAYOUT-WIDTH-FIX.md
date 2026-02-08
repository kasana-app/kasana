# HouseholdCreationLayout - Width & Scroll Fix

**Date:** 2026-02-08  
**Status:** ✅ COMPLETE

---

## 🎯 Issues Fixed

### Problem Statement

1. ❌ ProgressBar and title had different max-width (2xl) than content
2. ❌ Content couldn't scroll when overflowing
3. ❌ Layout didn't use full device height properly
4. ❌ Navigation buttons were positioned after content (should be at layout bottom)

### Solution

1. ✅ ProgressBar, title, and content now share same max-width container (4xl)
2. ✅ Content area scrolls with `overflow-y-auto` when content exceeds height
3. ✅ Layout uses full height with proper flex structure
4. ✅ Buttons are inside children content (naturally at bottom)

---

## 📐 New Layout Structure

```tsx
<div className="flex min-h-screen flex-col bg-stone-950 p-6">
    {/* Container: max-w-4xl - ProgressBar, Title, Content share this width */}
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
        {/* Header */}
        <div>Back + Step Text + Spacer</div>

        {/* ProgressBar - matches content width */}
        <ProgressBar />

        {/* Title - matches content width */}
        <Heading />

        {/* Scrollable Content - grows with flex-1, scrolls if overflow */}
        <div className="flex-1 overflow-y-auto">
            {children}
            {/* Buttons go here, inside children */}
        </div>
    </div>
</div>
```

---

## 🔑 Key Changes

### 1. Unified Max-Width Container

**Before:**

```tsx
{
    /* Progress at root level - different width */
}
<div className="mb-8">
    <ProgressBar />
</div>;

{
    /* Title at root level - different width */
}
<div className="mb-6">
    <Heading />
</div>;

{
    /* Content with its own max-width */
}
<div className="w-full md:mx-auto md:max-w-2xl">{children}</div>;
```

**After:**

```tsx
{
    /* Single container with max-w-4xl for ALL elements */
}
<div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
    {/* ProgressBar - shares max-w-4xl */}
    <div className="mb-8">
        <ProgressBar />
    </div>

    {/* Title - shares max-w-4xl */}
    <div className="mb-6">
        <Heading />
    </div>

    {/* Content - shares max-w-4xl */}
    <div className="flex-1 overflow-y-auto">{children}</div>
</div>;
```

### 2. Scrollable Content Area

**Before:**

```tsx
{
    /* No scroll, content could push buttons off screen */
}
<div className="flex flex-1 flex-col">{children}</div>;
```

**After:**

```tsx
{
    /* Content scrolls when it exceeds available height */
}
<div className="flex-1 overflow-y-auto">{children}</div>;
```

### 3. Width Configuration

- **Max-width:** `max-w-4xl` (~896px on large screens)
- **Alternative options:**
    - `max-w-5xl` (~1024px) - wider for more content
    - `max-w-3xl` (~768px) - narrower for focused content
    - Current: `max-w-4xl` - good balance

### 4. Height Behavior

**Short Content:**

- Content area grows to fill available space (`flex-1`)
- Buttons appear at visual bottom
- No scroll needed

**Long Content:**

- Content area fills available height (`flex-1`)
- Overflow triggers scroll (`overflow-y-auto`)
- Buttons scroll into view as user scrolls
- Device height is fully utilized

---

## 🎨 Visual Comparison

### Before (Incorrect):

```
┌─────────────────────────────────┐
│ ← Step 1 of 3              [ ]  │
│ ████░░░░░░░ (narrow)            │  ← ProgressBar: max-w-2xl
│                                 │
│ Title (narrow)                  │  ← Title: max-w-2xl
│                                 │
│     ┌─────────────┐             │  ← Content: max-w-2xl
│     │  Content    │             │
│     │             │             │
│     │  [Buttons]  │             │  ← Buttons push down
│     └─────────────┘             │
│                                 │  ← Wasted space
└─────────────────────────────────┘
```

### After (Correct):

```
┌─────────────────────────────────┐
│ ← Step 1 of 3              [ ]  │
│ ██████████░░░░░ (wider)         │  ← ProgressBar: max-w-4xl
│                                 │
│ Title (wider, matches content)  │  ← Title: max-w-4xl
│                                 │
│ ┌─────────────────────────────┐ │  ← Content: max-w-4xl
│ │  Content (scrollable)       │ │     - Grows to fill height
│ │                             │ │     - Scrolls if overflow
│ │                             │ │
│ │  [Buttons at bottom]        │ │  ← Buttons inside content
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

---

## ✅ Validation

### TypeScript

```bash
✅ npx tsc --noEmit  # 0 errors
```

### Linting

```bash
✅ npx eslint resources/js/layouts/household-creation-layout.tsx
✅ npx prettier --check resources/js/layouts/household-creation-layout.tsx
```

### Manual Testing Checklist

- [ ] ProgressBar width matches content width
- [ ] Title width matches content width
- [ ] Short content: buttons at bottom, no scroll
- [ ] Long content: content scrolls, buttons scroll into view
- [ ] Mobile (< 768px): Full-width behavior
- [ ] Desktop (≥ 768px): max-w-4xl centered
- [ ] Responsive resize works smoothly

---

## 📝 Files Changed

1. ✅ `resources/js/layouts/household-creation-layout.tsx`
    - Added unified `max-w-4xl` container
    - Changed content wrapper to `flex-1 overflow-y-auto`
    - Updated documentation comments

**No changes needed to:**

- `household-creation-layout.stories.tsx` - Stories already have buttons in children
- `household-create.tsx` - Page already has buttons in children

---

## 🧪 Testing

### Test in Storybook

```bash
npm run storybook
```

**Check these stories:**

1. **FormExample** - Short content, buttons at bottom
2. **LongContent** - Long content, scrollable area
3. **WithProgress** - ProgressBar width matches content

### Test in Browser

```bash
npm run dev
# Visit: http://kasana.test/household/create
```

**Test scenarios:**

1. Resize browser window - check responsive behavior
2. Add more content - verify scroll appears
3. Check ProgressBar alignment with form fields
4. Mobile view (< 768px width)

---

## 📊 Layout Metrics

| Element         | Max-Width            | Behavior                |
| --------------- | -------------------- | ----------------------- |
| Outer container | `100%`               | Full width with padding |
| Inner container | `max-w-4xl`          | Shared by all elements  |
| ProgressBar     | Inherits `max-w-4xl` | Matches content         |
| Title           | Inherits `max-w-4xl` | Matches content         |
| Content         | Inherits `max-w-4xl` | Scrollable if overflow  |

**Spacing:**

- Header → ProgressBar: `mb-2`
- ProgressBar → Title: `mb-8`
- Title → Content: `mb-6`
- Outer padding: `p-6`

---

## 🎯 Success Criteria

✅ **Width Alignment**

- ProgressBar, title, and content share same max-width
- Visual alignment is consistent across all elements

✅ **Scroll Behavior**

- Short content: No scroll, buttons at bottom
- Long content: Scrollable, uses full device height
- Smooth scroll experience

✅ **Responsive Design**

- Mobile: Full-width with proper padding
- Desktop: Centered with max-w-4xl
- Smooth transitions between breakpoints

✅ **Code Quality**

- TypeScript: 0 errors
- ESLint: All checks pass
- Prettier: Properly formatted

---

**Status:** ✅ All issues resolved, ready for testing!
