# Kasana Design System

A comprehensive React component library built with TypeScript, Tailwind CSS v4, and Framer Motion for the Kasana household management application.

## 🎨 Overview

This design system provides a complete set of reusable UI components following atomic design principles. All components are fully typed, accessible, and support both light and dark modes.

## 📦 Component Library

### Atoms (10 components)

**Typography**

- `Heading` - Semantic headings (h1-h6) with consistent styling
- `Text` - Body text with size/weight variants
- `MonoText` - Monospace text for numbers and code

**Icons**

- `Icon` - Lucide icon wrapper with size variants
- `RoomIcon` - Room-specific emoji icons (9 room types)
- `EmojiIcon` - Animated emoji wrapper with fire animation

**Inputs**

- `TaskCheckbox` - Styled checkbox for task completion
- `Input` - Text input with variants
- `Textarea` - Multi-line text input

**Gamification**

- `LevelBadge` - User level display with 3 variants (23 stories)

### Molecules (7 components)

**Progress Indicators**

- `ProgressBar` - Linear progress with color transitions (15 stories)
- `ProgressRing` - Circular progress indicator (17 stories)

**Task Components**

- `TaskMeta` - Task metadata display (frequency, points)
- `TaskStatus` - Task status with icons (13 stories)
- `TaskContent` - Task title and description

**Gamification**

- `XPBar` - Experience points bar with level badge (26 stories)

**Celebration**

- `ConfettiEffect` - Particle animation system (21 stories)

### Organisms (8 components)

**Task Management**

- `TaskCard` - Complete task card with swipe gestures (31 stories)

**Gamification**

- `StreakCounter` - Daily streak counter with milestone effects (22 stories)

**Room Management**

- `RoomCard` - Room progress overview (25 stories)

**Celebration**

- `CelebrationOverlay` - Full-screen celebration modal (24 stories)
- `AchievementCard` - Achievement display (29 stories)

**Navigation**

- `HouseholdSwitcher` - Household dropdown selector (18 stories)
- `UserMenu` - User profile dropdown (9 stories)
- `MainNav` - Primary navigation bar (8 stories)

## 🚀 Getting Started

### Installation

All components are located in `resources/js/components/` and organized by atomic design level:

```
resources/js/components/
├── atoms/           # Basic building blocks
├── molecules/       # Simple component combinations
└── organisms/       # Complex, feature-complete components
```

### Usage

```tsx
import { TaskCard } from '@/components/organisms/TaskCard';
import { ProgressBar } from '@/components/molecules/ProgressBar';
import { Heading } from '@/components/atoms/Heading';

function MyComponent() {
    return (
        <div>
            <Heading level={1}>My Tasks</Heading>
            <ProgressBar progress={75} />
            <TaskCard
                title="Clean kitchen"
                completed={false}
                onToggle={() => {}}
            />
        </div>
    );
}
```

## 🎭 Storybook

View all components in Storybook:

```bash
npm run storybook
```

Then open http://localhost:6006

### Component Stories

Each component has comprehensive Storybook stories including:

- Basic examples
- All variants and states
- Interactive examples
- Edge cases
- Usage in context
- Mobile/responsive examples

**Total Stories: ~300+ across all components**

## 🎨 Design Tokens

### Colors

**Primary Colors**

- **Terracotta**: `terracotta-{100-900}` - Primary brand color
- **Sage**: `sage-{100-900}` - Success, completion states
- **Stone**: `stone-{50-950}` - Neutral grays

**Accent Colors**

- **Sky**: `sky-{100-900}` - Info states
- **Lavender**: `lavender-{100-900}` - Special features

### Typography

**Font Families**

- Default: `font-sans` (Inter)
- Monospace: `font-mono` (JetBrains Mono)

**Font Sizes**

- `text-xs` to `text-9xl`
- Responsive sizing with `sm:`, `md:`, `lg:` breakpoints

**Font Weights**

- `font-normal` (400)
- `font-medium` (500)
- `font-semibold` (600)
- `font-bold` (700)

### Spacing

Consistent spacing scale:

- `p-{size}`, `m-{size}`: 0, 1, 2, 3, 4, 6, 8, 12, 16, 20, 24...
- Responsive: `sm:p-6`, `md:p-8`, `lg:p-10`

### Border Radius

- `rounded-lg` - Standard cards (0.5rem)
- `rounded-xl` - Prominent cards (0.75rem)
- `rounded-2xl` - Modals (1rem)
- `rounded-full` - Circles

## 🌙 Dark Mode

All components support dark mode using Tailwind's `dark:` variant:

```tsx
<div className="bg-white text-stone-900 dark:bg-stone-800 dark:text-stone-100">
    Content
</div>
```

### Dark Mode Guidelines

1. **Shadows**: Always remove in dark mode with `dark:shadow-none`
2. **Borders**: Use opacity for subtle borders: `border-stone-200/60 dark:border-stone-700/50`
3. **Backgrounds**: Use stone-800 for dark backgrounds
4. **Text**: stone-100 for primary, stone-400 for muted

## ⚡ Animations

### Framer Motion

All components use Framer Motion for smooth animations:

```tsx
<motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
>
    Content
</motion.div>
```

### Animation Patterns

**Spring Animations**

- Card mounts: `stiffness: 300, damping: 25`
- Progress bars: `stiffness: 100, damping: 20`
- Badges: `stiffness: 400, damping: 15`

**Hover Effects**

- Lift: `whileHover={{ y: -2 }}`
- Scale: `whileHover={{ scale: 1.05 }}`

**Active States**

- Scale down: `active:scale-[0.98]`

## 📱 Responsive Design

### Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Mobile-First Approach

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
    {/* Cards */}
</div>
```

### Touch Targets

- Minimum touch target: 44x44px
- Interactive cards: 160px+ width on mobile

## 🎯 Component Patterns

### Cards

```tsx
<div className="rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none">
    Content
</div>
```

### Buttons

```tsx
<button className="rounded-lg bg-terracotta-500 px-4 py-2 text-white transition-colors hover:bg-terracotta-600">
    Click me
</button>
```

### Interactive Elements

```tsx
<motion.button
    className="cursor-pointer transition-all hover:shadow-md active:scale-[0.98] dark:hover:shadow-none"
    whileHover={{ y: -2 }}
>
    Interactive
</motion.button>
```

## 🧪 Testing

Components are built to be testable:

```tsx
import { render, screen } from '@testing-library/react';
import { TaskCard } from '@/components/organisms/TaskCard';

test('renders task card', () => {
    render(<TaskCard title="Test Task" completed={false} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
});
```

## 📚 Usage Examples

### Dashboard Page

```tsx
import { MainNav } from '@/components/organisms/MainNav';
import { RoomCard } from '@/components/organisms/RoomCard';
import { StreakCounter } from '@/components/organisms/StreakCounter';

function Dashboard() {
    return (
        <>
            <MainNav {...navProps} />
            <div className="p-6">
                <StreakCounter days={7} />
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <RoomCard
                        room="kitchen"
                        name="Kitchen"
                        completed={3}
                        total={5}
                    />
                    {/* More rooms */}
                </div>
            </div>
        </>
    );
}
```

### Task List

```tsx
import { TaskCard } from '@/components/organisms/TaskCard';

function TaskList({ tasks }) {
    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    title={task.title}
                    description={task.description}
                    completed={task.completed}
                    frequency={task.frequency}
                    points={task.points}
                    onToggle={() => handleToggle(task.id)}
                />
            ))}
        </div>
    );
}
```

### Celebration Flow

```tsx
import { CelebrationOverlay } from '@/components/organisms/CelebrationOverlay';
import { ConfettiEffect } from '@/components/molecules/ConfettiEffect';

function TaskCompletion() {
    const [showCelebration, setShowCelebration] = useState(false);

    return (
        <>
            <button onClick={() => setShowCelebration(true)}>
                Complete Task
            </button>

            <ConfettiEffect active={showCelebration} particleCount={50} />

            <CelebrationOverlay
                isOpen={showCelebration}
                onClose={() => setShowCelebration(false)}
                emoji="🎉"
                title="Task Complete!"
                subtitle="Great job!"
            />
        </>
    );
}
```

## 🎓 Best Practices

### Component Structure

1. **Props Interface**: Always define TypeScript interfaces
2. **Default Props**: Use default parameters
3. **Variants**: Use `cn()` utility for conditional classes
4. **Accessibility**: Include ARIA labels and keyboard support
5. **Documentation**: JSDoc comments for all components

### Styling Guidelines

1. **No inline styles**: Use Tailwind classes
2. **Consistent spacing**: Use spacing scale (p-4, p-6, etc.)
3. **Dark mode**: Always provide dark variants
4. **Responsive**: Mobile-first approach
5. **Shadows**: Remove in dark mode

### Animation Guidelines

1. **Spring animations**: For organic feel
2. **Short duration**: 200-300ms for UI feedback
3. **Subtle effects**: Don't distract from content
4. **Performance**: Use transform properties (not layout)

## 🔧 Utilities

### `cn()` Utility

Combines class names with conditional logic:

```tsx
import { cn } from '@/lib/utils';

<div
    className={cn(
        'base-classes',
        isActive && 'active-classes',
        isDark && 'dark-classes',
        className, // Allow override
    )}
/>;
```

## 📖 Further Reading

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Atomic Design Methodology](https://atomicdesign.bradfrost.com/)

## 🎉 Credits

Built with love for Kasana - the household management app that makes cleaning feel like a game!

**Design System Version**: 1.0.0  
**Build Date**: February 2026  
**Total Components**: 25  
**Total Stories**: ~300+  
**Completion**: 100% ✨
