# Kasana Design System

## Design Philosophy

**"Warm productivity"** — Kasana should feel like a trusted friend helping you keep your home together, not a corporate task manager. The design balances the clean professionalism of tools like Oh Dear with the warm, human-centered approach of HiBob.

### Core Principles

1. **Dark-first, light-ready** — Dark mode is the default, designed first. Light mode is a thoughtful adaptation, not an afterthought.

2. **Calm confidence** — The UI should feel reassuring. When tasks are done, celebrate. When things are overdue, guide without panic.

3. **Earned delight** — Gamification rewards consistency, not just completion. Streaks, progress rings, and celebrations are earned through habit.

4. **Speed over spectacle** — Mobile-first, one-handed operation. The most common action (mark task done) should be instant and satisfying.

---

## Color System

### Primary Palette

```css
:root {
  /* Terracotta - Primary action, warmth, completion */
  --terracotta-50: #fdf6f3;
  --terracotta-100: #fbe8e1;
  --terracotta-200: #f8d5c7;
  --terracotta-300: #f2b8a2;
  --terracotta-400: #e8926f;
  --terracotta-500: #dc7046;  /* Primary */
  --terracotta-600: #c9593a;
  --terracotta-700: #a84830;
  --terracotta-800: #8a3d2c;
  --terracotta-900: #723629;
  --terracotta-950: #3d1a12;

  /* Sage - Secondary, balance, nature, calm */
  --sage-50: #f4f7f4;
  --sage-100: #e4ebe4;
  --sage-200: #c9d7ca;
  --sage-300: #a3baa5;
  --sage-400: #7a9a7d;  /* Primary */
  --sage-500: #5a7d5d;
  --sage-600: #46634a;
  --sage-700: #3a503d;
  --sage-800: #314134;
  --sage-900: #29362c;
  --sage-950: #141d16;

  /* Neutral - Stone tones (warm grays) */
  --stone-50: #fafaf9;
  --stone-100: #f5f5f4;
  --stone-200: #e7e5e4;
  --stone-300: #d6d3d1;
  --stone-400: #a8a29e;
  --stone-500: #78716c;
  --stone-600: #57534e;
  --stone-700: #44403c;
  --stone-800: #292524;
  --stone-900: #1c1917;
  --stone-950: #0c0a09;
}
```

### Semantic Colors

```css
:root {
  /* Status */
  --color-success: var(--sage-400);
  --color-warning: #e9a23b;
  --color-error: #dc4a4a;
  --color-info: #5b9bd5;

  /* Task states */
  --color-overdue: var(--terracotta-500);
  --color-due-today: var(--terracotta-400);
  --color-upcoming: var(--sage-400);
  --color-completed: var(--sage-500);

  /* Gamification */
  --color-streak: #f59e0b;  /* Amber for fire/streak */
  --color-xp: var(--sage-400);
  --color-level-up: var(--terracotta-400);
  --color-achievement: #a855f7;  /* Purple for special moments */
}
```

### Dark Theme (Default)

```css
[data-theme="dark"] {
  --bg-primary: var(--stone-950);
  --bg-secondary: var(--stone-900);
  --bg-tertiary: var(--stone-800);
  --bg-elevated: var(--stone-800);
  --bg-hover: var(--stone-700);

  --text-primary: var(--stone-100);
  --text-secondary: var(--stone-400);
  --text-muted: var(--stone-500);

  --border-default: var(--stone-700);
  --border-subtle: var(--stone-800);

  --accent-primary: var(--terracotta-500);
  --accent-secondary: var(--sage-400);
}
```

### Light Theme

```css
[data-theme="light"] {
  --bg-primary: var(--stone-50);
  --bg-secondary: white;
  --bg-tertiary: var(--stone-100);
  --bg-elevated: white;
  --bg-hover: var(--stone-100);

  --text-primary: var(--stone-900);
  --text-secondary: var(--stone-600);
  --text-muted: var(--stone-400);

  --border-default: var(--stone-200);
  --border-subtle: var(--stone-100);

  --accent-primary: var(--terracotta-600);
  --accent-secondary: var(--sage-500);
}
```

---

## Typography

### Font Stack

```css
:root {
  /* Display - For headings, celebrations, big moments */
  --font-display: 'Outfit', system-ui, sans-serif;

  /* Body - For everything else */
  --font-body: 'Plus Jakarta Sans', system-ui, sans-serif;

  /* Mono - For stats, numbers, streaks */
  --font-mono: 'JetBrains Mono', 'SF Mono', monospace;
}
```

**Why these fonts:**
- **Outfit** — Geometric, friendly, modern. Great for big numbers (streak counts) and celebratory moments. Has personality without being childish.
- **Plus Jakarta Sans** — Warm, readable, professional. Indonesian origin pairs nicely with "Kasana" (Sanskrit-derived).
- **JetBrains Mono** — Clean monospace for stats and timers.

### Type Scale

```css
:root {
  --text-xs: 0.75rem;     /* 12px - Captions, timestamps */
  --text-sm: 0.875rem;    /* 14px - Secondary text */
  --text-base: 1rem;      /* 16px - Body text */
  --text-lg: 1.125rem;    /* 18px - Emphasized body */
  --text-xl: 1.25rem;     /* 20px - Card titles */
  --text-2xl: 1.5rem;     /* 24px - Section headers */
  --text-3xl: 1.875rem;   /* 30px - Page titles */
  --text-4xl: 2.25rem;    /* 36px - Big numbers */
  --text-5xl: 3rem;       /* 48px - Hero stats */
  --text-6xl: 3.75rem;    /* 60px - Celebrations */
}
```

---

## Spacing & Layout

### Spacing Scale

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
}
```

### Border Radius

```css
:root {
  --radius-sm: 0.375rem;   /* 6px - Buttons, inputs */
  --radius-md: 0.5rem;     /* 8px - Cards */
  --radius-lg: 0.75rem;    /* 12px - Modals, sheets */
  --radius-xl: 1rem;       /* 16px - Large cards */
  --radius-2xl: 1.5rem;    /* 24px - Hero elements */
  --radius-full: 9999px;   /* Pills, avatars */
}
```

### Shadows (Dark mode optimized)

```css
:root {
  /* Dark mode: subtle glow instead of shadow */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);

  /* Glow effects for interactive elements */
  --glow-terracotta: 0 0 20px rgba(220, 112, 70, 0.3);
  --glow-sage: 0 0 20px rgba(122, 154, 125, 0.3);
  --glow-streak: 0 0 20px rgba(245, 158, 11, 0.4);
}
```

---

## Components

### Task Card

The most important component. Must be:
- Swipeable on mobile (swipe right = complete)
- Tappable anywhere to expand details
- Clear status indication without being alarming

```
┌─────────────────────────────────────────────┐
│  ○  Clean kitchen counters          Today   │
│     🍳 Kitchen · 10 min                     │
└─────────────────────────────────────────────┘

States:
- Default: Stone background, subtle border
- Due today: Terracotta left border accent
- Overdue: Terracotta background tint, pulsing dot
- Completed: Sage checkmark, strikethrough, fade
```

### Completion Celebration

When a task is marked complete:

1. **Micro celebration** (every task)
    - Checkmark morphs from circle with satisfying spring animation
    - Brief confetti burst (3-5 particles, terracotta/sage)
    - Haptic feedback on mobile

2. **Streak milestone** (7, 14, 30, 60, 90 days)
    - Full-screen celebration overlay
    - Animated number with fire emoji
    - Shareable achievement card

3. **Daily completion** (all tasks for day done)
    - "All done!" banner with sage background
    - Progress ring fills completely
    - Sound effect (optional, off by default)

### Progress Ring

Circular progress indicator used throughout:

```
      ╭─────╮
     ╱   73%  ╲
    │    ◉     │
     ╲        ╱
      ╰─────╯
```

- Terracotta stroke for in-progress
- Sage stroke for completed
- Animated fill on load
- Used in: daily progress, weekly overview, room completion

### Streak Counter

```
┌─────────────────┐
│  🔥 14 days     │
│  Keep it up!    │
└─────────────────┘
```

- Fire emoji animates subtly (flicker)
- Number uses display font, large
- Glowing amber background on milestone days
- Shows "longest streak" as secondary stat

### Room Card

```
┌─────────────────────────────────┐
│  🍳 Kitchen                     │
│  ━━━━━━━━━━░░░░  3/5 tasks     │
│  Next: Clean stovetop (2 days) │
└─────────────────────────────────┘
```

- Icon per room (emoji or custom icon set)
- Mini progress bar
- Preview of next due task

### Household Switcher

For users with multiple homes:

```
┌─────────────────────────────────┐
│  🏠 Main Apartment        ✓    │
├─────────────────────────────────┤
│  🏡 Beach House                 │
├─────────────────────────────────┤
│  + Add household                │
└─────────────────────────────────┘
```

- Slide-over panel from left
- Current household highlighted
- Quick access from header

---

## Iconography

### Room Icons

Use emoji for v1 (fast, universal, fun):

- 🍳 Kitchen
- 🛁 Bathroom
- 🛏️ Bedroom
- 🛋️ Living Room
- 🧺 Laundry
- 🏠 General
- 🌳 Outdoor
- 🐾 Pet

### Action Icons

Use Lucide icons (already in ShadCN):

- `check` — Complete task
- `clock` — Due date
- `flame` — Streak
- `users` — Household members
- `home` — Households
- `settings` — Settings
- `plus` — Add new
- `calendar` — Schedule

### Status Indicators

- `○` Empty circle — Not started
- `◐` Half circle — In progress (for multi-step tasks, future)
- `●` Filled circle — Completed (sage)
- `◉` Dot circle — Due today (terracotta)
- `⚠` Warning — Overdue

---

## Gamification System

### XP (Experience Points)

```
Points earned:
- Complete any task: +10 XP
- Complete task on time: +15 XP
- Complete all daily tasks: +25 XP bonus
- Maintain streak (per day): +5 XP
- First task of the day: +5 XP
```

### Levels

```
Level 1: Rookie Cleaner (0 XP)
Level 2: Tidy Apprentice (100 XP)
Level 3: Dust Buster (250 XP)
Level 4: Clean Machine (500 XP)
Level 5: Household Hero (1000 XP)
Level 6: Domestic Champion (2000 XP)
Level 7: Cleanliness Guru (4000 XP)
Level 8: Home Whisperer (7000 XP)
Level 9: Legendary Keeper (10000 XP)
Level 10: Master of the House (15000 XP)
```

### Achievements (Badges)

**Consistency:**
- 🔥 "First Spark" — 3-day streak
- 🔥🔥 "Getting Warm" — 7-day streak
- 🔥🔥🔥 "On Fire" — 14-day streak
- ⭐ "Unstoppable" — 30-day streak
- 💎 "Diamond Hands" — 90-day streak

**Completion:**
- ✨ "Fresh Start" — Complete first task
- 🧹 "Spring Cleaning" — Complete 10 tasks in one day
- 🏆 "Perfect Week" — Complete all tasks for 7 days
- 👑 "Monthly Master" — Complete all tasks for 30 days

**Rooms:**
- 🍳 "Kitchen Commander" — 50 kitchen tasks
- 🛁 "Bathroom Boss" — 50 bathroom tasks
- 🛏️ "Bedroom Baron" — 50 bedroom tasks

**Social:**
- 🤝 "Team Player" — Invite first household member
- 👨‍👩‍👧‍👦 "Full House" — 4+ members in household
- 🎁 "Helping Hand" — Complete someone else's task

---

## Animations

### Principles

1. **Fast by default** — Most transitions under 200ms
2. **Spring physics** — Natural bounce, not linear
3. **Purpose-driven** — Animation should communicate, not decorate

### Key Animations

```css
/* Task completion checkmark */
@keyframes check-bounce {
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

/* Streak fire flicker */
@keyframes fire-flicker {
  0%, 100% { transform: scale(1) rotate(0deg); }
  25% { transform: scale(1.05) rotate(-2deg); }
  75% { transform: scale(0.95) rotate(2deg); }
}

/* Progress ring fill */
@keyframes ring-fill {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: var(--progress); }
}

/* Celebration confetti */
@keyframes confetti-fall {
  0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100px) rotate(720deg); opacity: 0; }
}

/* Card slide in (list) */
@keyframes slide-in {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}
```

### Framer Motion Variants (React)

```typescript
const taskCard = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
  transition: { type: "spring", stiffness: 300, damping: 25 }
};

const checkmark = {
  initial: { scale: 0, rotate: -45 },
  animate: { scale: 1, rotate: 0 },
  transition: { type: "spring", stiffness: 500, damping: 15 }
};

const celebration = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 1.1, opacity: 0 },
  transition: { duration: 0.3 }
};
```

---

## Screen Layouts

### Home Screen ("My Tasks")

```
┌─────────────────────────────────────────────┐
│  ☰  My Tasks                    🏠  👤     │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │      Today's Progress               │   │
│  │          ╭─────╮                    │   │
│  │         ╱  4/6  ╲      🔥 14 days   │   │
│  │        │   67%   │                  │   │
│  │         ╲       ╱                   │   │
│  │          ╰─────╯                    │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  Due Today ─────────────────────────────   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  ○  Clean kitchen counters   Today  │   │
│  │     🍳 Kitchen · 10 min             │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  ○  Take out trash           Today  │   │
│  │     🍳 Kitchen · 5 min              │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  Upcoming ──────────────────────────────   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  ○  Vacuum living room      Tomorrow│   │
│  │     🛋️ Living Room · 15 min         │   │
│  └─────────────────────────────────────┘   │
│                                             │
├─────────────────────────────────────────────┤
│   🏠        📋        📊        ⚙️        │
│  Home     Tasks    Stats    Settings       │
└─────────────────────────────────────────────┘
```

### Household Dashboard

```
┌─────────────────────────────────────────────┐
│  ← Back      Main Apartment          ⚙️    │
├─────────────────────────────────────────────┤
│                                             │
│  Members ───────────────────────────────   │
│                                             │
│  👤 Francisco (You)    🔥 14 · 2/3 today   │
│  👤 Sofia              🔥 7  · 1/2 today   │
│  👤 Maria              🔥 3  · 0/1 today   │
│                                             │
│  Rooms ─────────────────────────────────   │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ 🍳       │  │ 🛁       │  │ 🛏️       │  │
│  │ Kitchen  │  │ Bathroom │  │ Bedroom  │  │
│  │ ━━━░░ 3/5│  │ ━━━━ 4/4 │  │ ━░░░ 1/4 │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ 🛋️       │  │ 🧺       │  │ 🐾       │  │
│  │ Living   │  │ Laundry  │  │ Pet      │  │
│  │ ━━░░ 2/4 │  │ ━━━░ 3/4 │  │ ━━━━ 2/2 │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                             │
│  Weekly Overview ───────────────────────   │
│                                             │
│  M   T   W   T   F   S   S                 │
│  ●   ●   ●   ◐   ○   ○   ○                 │
│                                             │
└─────────────────────────────────────────────┘
```

### AI Onboarding Wizard

```
┌─────────────────────────────────────────────┐
│                                    Skip →   │
├─────────────────────────────────────────────┤
│                                             │
│           ┌─────────────────┐               │
│           │    ✨ 🏠 ✨     │               │
│           └─────────────────┘               │
│                                             │
│        Let's set up your home               │
│                                             │
│    Answer a few questions and we'll         │
│    create a personalized cleaning plan      │
│                                             │
│                                             │
│    What type of home is this?               │
│                                             │
│    ┌─────────────────────────────────┐     │
│    │  🏢  Apartment                  │     │
│    └─────────────────────────────────┘     │
│    ┌─────────────────────────────────┐     │
│    │  🏠  House                      │     │
│    └─────────────────────────────────┘     │
│    ┌─────────────────────────────────┐     │
│    │  🏡  Studio                     │     │
│    └─────────────────────────────────┘     │
│                                             │
│    ━━━━━━━━━░░░░░░░░░░░░  Step 1 of 5      │
│                                             │
└─────────────────────────────────────────────┘
```

### Task Completion Celebration

```
┌─────────────────────────────────────────────┐
│                                             │
│                                             │
│              🎉  🎊  ✨                     │
│                                             │
│           ┌─────────────────┐               │
│           │                 │               │
│           │    🔥 14        │               │
│           │    DAYS         │               │
│           │                 │               │
│           └─────────────────┘               │
│                                             │
│        You're on fire!                      │
│                                             │
│    Keep going to unlock "On Fire" badge     │
│                                             │
│                                             │
│    ┌─────────────────────────────────┐     │
│    │         Continue →              │     │
│    └─────────────────────────────────┘     │
│                                             │
│    ┌─────────────────────────────────┐     │
│    │       Share achievement         │     │
│    └─────────────────────────────────┘     │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Responsive Breakpoints

```css
/* Mobile first */
--breakpoint-sm: 640px;   /* Large phones */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Laptops */
--breakpoint-xl: 1280px;  /* Desktops */
```

### Mobile Considerations

- Bottom navigation (thumb-friendly)
- Swipe gestures for task completion
- Pull-to-refresh for task list
- Floating action button for quick add
- Sheet modals instead of popovers

---

## Accessibility

### Color Contrast

All text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text).

### Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Focus States

```css
:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}
```

### Screen Reader

- All interactive elements have accessible names
- Status changes announced via aria-live
- Streak/XP changes announced subtly

---

## Implementation Notes

### Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        terracotta: {
          50: '#fdf6f3',
          // ... full scale
          500: '#dc7046',
          // ...
        },
        sage: {
          50: '#f4f7f4',
          // ... full scale
          400: '#7a9a7d',
          // ...
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'check-bounce': 'check-bounce 0.4s ease-out',
        'fire-flicker': 'fire-flicker 1s ease-in-out infinite',
        'ring-fill': 'ring-fill 1s ease-out forwards',
      },
    },
  },
};
```

### ShadCN Customization

Override ShadCN defaults in `globals.css` with Kasana palette. Key components to customize:
- Button (terracotta primary, sage secondary)
- Card (stone backgrounds, warm borders)
- Progress (terracotta/sage fills)
- Dialog (larger radius, centered)
- Toast (celebration style for achievements)

---

## Assets to Create

### Logo

Simple wordmark "Kasana" in Outfit font with a subtle house/home element integrated. Could be:
- The 'a' letters stylized as small houses
- A small roof above the 'K'
- A doorway shape in negative space

### App Icon

- Square with rounded corners
- Terracotta/sage gradient background
- Simple white house or checkmark icon
- Works at all sizes (16px to 512px)

### Illustrations

For empty states and onboarding:
- Clean home (celebration)
- Messy to clean transformation
- Family/roommates working together
- Each room type (kitchen, bathroom, etc.)

Style: Simple, geometric, warm colors. Not too cute/childish.

---

## Next Steps

1. Create Tailwind config with full color palette
2. Set up font loading (Google Fonts or self-hosted)
3. Build core components in ShadCN
4. Create Figma/design file for quick iteration
5. Prototype key animations in Framer Motion

---

*Design system v1.0 — February 2026*
*For Kasana household management app*
