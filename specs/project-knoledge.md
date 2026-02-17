# Kasana — Complete Project Knowledge

> **Last Updated:** February 2026  
> **Version:** 2.0  
> **Status:** In Development

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Design System](#3-design-system)
4. [Data Model](#4-data-model)
5. [Household Members & Child Safety](#5-household-members--child-safety)
6. [Onboarding Flow](#6-onboarding-flow)
7. [AI Integration](#7-ai-integration)
8. [Meal Planning (Future)](#8-meal-planning-future)
9. [Monetization](#9-monetization)
10. [UI Prototypes Reference](#10-ui-prototypes-reference)
11. [Phase Plan](#11-phase-plan)

---

# 1. Project Overview

## What is Kasana?

Kasana is a household operations management app that helps individuals and families organize cleaning schedules, chores, and (eventually) meal planning. It uses AI to generate personalized cleaning plans during onboarding, making setup fast and frictionless.

**Domain:** kasana.app

**Name origin:** "Kasana" derives from Sanskrit, meaning "home" or "dwelling place" — fitting for an app about household management.

## Target Audience

- Singles living alone
- Couples sharing a home
- Families with children
- Roommates sharing spaces
- Anyone managing a living space

## Core Value Proposition

1. **AI-Powered Setup** — Answer a few questions, get a complete cleaning schedule in minutes
2. **Gamification** — Streaks, achievements, and progress tracking make chores satisfying
3. **Family-Friendly** — Assign tasks to household members, including age-appropriate tasks for children
4. **Free Forever** — No subscription, monetized through optional partner services

## Key Differentiators

| Feature | Kasana | Traditional Apps |
|---------|--------|------------------|
| Setup time | 2 minutes (AI) | 30+ minutes (manual) |
| Personalization | AI adapts to your home | Generic templates |
| Cost | Free | $5-15/month |
| Child support | Kid Mode, age-appropriate tasks | None |
| Design | Warm, calm, dark-first | Clinical, bright |

---

# 2. Tech Stack

## Core Technologies

| Layer | Technology | Notes |
|-------|-----------|-------|
| Backend | Laravel 12 | Latest stable |
| Auth | Fortify | Via Laravel starter kit |
| Frontend | Inertia.js + React + TypeScript | SPA experience |
| UI Components | ShadCN UI + Tailwind CSS | Customized to Kasana palette |
| Admin Panel | Filament | Back-office only |
| AI | Laravel AI SDK (`laravel/ai`) | Anthropic provider |
| Deployment | Laravel Cloud | Managed hosting |
| Future Native | NativePHP | Desktop/mobile apps |

## Coding Standards

### Action Classes
- All action classes are `final`
- Single responsibility
- Invokable or with explicit `execute()` method

```php
final class CreateHousehold
{
    public function execute(User $user, array $data): Household
    {
        // ...
    }
}
```

### Enums
- PHP int-backed enums for all status/type fields
- Database stores as `unsignedTinyInteger` or `unsignedSmallInteger`
- Cast in model using enum class

```php
enum HouseholdType: int
{
    case Family = 1;
    case Couple = 2;
    case Roommates = 3;
    case Solo = 4;
}
```

### Migrations
- No default values — handle in application layer
- No cascade deletes — handle in application layer
- No database enum types — use unsigned integers
- Foreign keys without `cascadeOnDelete()`

### Translations
- All user-facing strings use `__()` helper
- Translation keys in `snake_case`
- Organized by feature in `lang/{locale}/` files
- Supported: English (en), Portuguese (pt)

---

# 3. Design System

## Design Philosophy

**"Warm productivity"** — Kasana should feel like a trusted friend helping you keep your home together, not a corporate task manager.

### Core Principles

1. **Dark-first, light-ready** — Dark mode is default, designed first
2. **Calm confidence** — Reassuring, not alarming when tasks are overdue
3. **Earned delight** — Gamification rewards consistency, not just completion
4. **Speed over spectacle** — Mobile-first, one-handed operation

## Color Palette

### Primary Colors

```css
/* Terracotta - Primary action, warmth, completion */
--terracotta-400: #e8926f;
--terracotta-500: #dc7046;  /* PRIMARY */
--terracotta-600: #c9593a;

/* Sage - Secondary, balance, nature, calm */
--sage-300: #a3baa5;
--sage-400: #7a9a7d;  /* PRIMARY */
--sage-500: #5a7d5d;

/* Stone - Neutral warm grays */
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
```

### Semantic Colors

```css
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
--color-streak: #f59e0b;  /* Amber for fire */
--color-achievement: #a855f7;  /* Purple */
```

### Dark Theme (Default)

```css
--bg-primary: var(--stone-950);
--bg-secondary: var(--stone-900);
--bg-tertiary: var(--stone-800);
--text-primary: var(--stone-100);
--text-secondary: var(--stone-400);
--border-default: var(--stone-700);
```

## Typography

```css
/* Display - Headings, celebrations, big moments */
--font-display: 'Outfit', system-ui, sans-serif;

/* Body - Everything else */
--font-body: 'Plus Jakarta Sans', system-ui, sans-serif;

/* Mono - Stats, numbers, streaks */
--font-mono: 'JetBrains Mono', monospace;
```

### Why These Fonts

- **Outfit** — Geometric, friendly, modern. Great for big numbers and celebrations
- **Plus Jakarta Sans** — Warm, readable, professional. Indonesian origin pairs nicely with "Kasana"
- **JetBrains Mono** — Clean monospace for stats and timers

## Responsive Breakpoints

| Breakpoint | Width | Devices |
|------------|-------|---------|
| xs | 0 – 639px | Small phones |
| sm | 640 – 767px | Large phones |
| md | 768 – 1023px | Tablets portrait |
| lg | 1024 – 1279px | Tablets landscape, laptops |
| xl | 1280 – 1535px | Laptops, desktops |
| 2xl | 1536px+ | Large monitors |

## Key Components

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
```

### Streak Counter
```
┌─────────────────┐
│  🔥 14 days     │
│  Keep it up!    │
└─────────────────┘
```
- Fire emoji animates subtly
- Glowing amber background on milestone days

### Progress Ring
Circular progress used throughout for daily/weekly completion.

---

# 4. Data Model

## Core Enums

```php
enum HouseholdType: int {
    case Family = 1;
    case Couple = 2;
    case Roommates = 3;
    case Solo = 4;
}

enum MemberRole: string {
    case ADMIN = 'admin';
    case ADULT = 'adult';
    case TEEN = 'teen';
    case CHILD = 'child';
    case HELPER = 'helper';
}

enum MemberStatus: string {
    case LINKED = 'linked';     // Has user account
    case INVITED = 'invited';   // Awaiting acceptance
    case MANAGED = 'managed';   // No account (children)
    case PENDING = 'pending';   // Placeholder
}

enum TaskFrequency: int {
    case Daily = 1;
    case EveryOtherDay = 2;
    case TwiceWeekly = 3;
    case Weekly = 4;
    case Biweekly = 5;
    case Monthly = 6;
    case Quarterly = 7;
    case Yearly = 8;
}

enum RoomCategory: int {
    case Kitchen = 1;
    case Bathroom = 2;
    case Bedroom = 3;
    case LivingRoom = 4;
    case Laundry = 5;
    case General = 6;
    case Outdoor = 7;
    case Pet = 8;
}

enum TaskAgeSuitability: string {
    case ADULT_ONLY = 'adult_only';
    case TEEN_UP = 'teen_up';
    case ALL_AGES = 'all_ages';
    case KID_FRIENDLY = 'kid_friendly';
}
```

## Database Schema

### households
```sql
CREATE TABLE households (
    id BIGINT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type TINYINT UNSIGNED NOT NULL,  -- HouseholdType enum
    timezone VARCHAR(50),
    cleaning_standard TINYINT UNSIGNED,  -- 1=Relaxed, 2=Standard, 3=Thorough
    onboarding_completed_at TIMESTAMP NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### household_members
```sql
CREATE TABLE household_members (
    id BIGINT PRIMARY KEY,
    household_id BIGINT NOT NULL,
    user_id BIGINT NULL,  -- NULL if not linked to account
    
    -- Member identity
    name VARCHAR(255) NOT NULL,
    avatar_emoji VARCHAR(10) DEFAULT '👤',
    role VARCHAR(20) NOT NULL,  -- admin, adult, teen, child, helper
    
    -- Age info (for task suitability)
    birth_year SMALLINT NULL,
    is_minor BOOLEAN DEFAULT FALSE,
    
    -- Invitation tracking
    status VARCHAR(20) NOT NULL,
    invite_email VARCHAR(255) NULL,
    invite_token VARCHAR(64) NULL,
    invited_at TIMESTAMP NULL,
    joined_at TIMESTAMP NULL,
    
    -- For managed profiles
    managed_by BIGINT NULL REFERENCES household_members(id),
    kid_pin VARCHAR(4) NULL,
    
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### rooms
```sql
CREATE TABLE rooms (
    id BIGINT PRIMARY KEY,
    household_id BIGINT NOT NULL,
    name VARCHAR(255) NOT NULL,
    category TINYINT UNSIGNED NOT NULL,  -- RoomCategory enum
    icon VARCHAR(10),  -- Emoji
    sort_order SMALLINT UNSIGNED,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### tasks
```sql
CREATE TABLE tasks (
    id BIGINT PRIMARY KEY,
    household_id BIGINT NOT NULL,
    room_id BIGINT NULL,
    name VARCHAR(255) NOT NULL,
    frequency TINYINT UNSIGNED NOT NULL,  -- TaskFrequency enum
    estimated_minutes SMALLINT UNSIGNED,
    assigned_to BIGINT NULL,  -- household_member_id
    age_suitability VARCHAR(20),  -- TaskAgeSuitability
    
    -- Rotation
    rotation_enabled BOOLEAN DEFAULT FALSE,
    rotation_members JSON NULL,
    rotation_index TINYINT UNSIGNED DEFAULT 0,
    
    -- Scheduling
    next_due_at TIMESTAMP NULL,
    last_completed_at TIMESTAMP NULL,
    
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### task_completions
```sql
CREATE TABLE task_completions (
    id BIGINT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    household_member_id BIGINT NOT NULL,
    completed_at TIMESTAMP NOT NULL,
    scheduled_for DATE NOT NULL,
    was_late BOOLEAN DEFAULT FALSE,
    notes TEXT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### streaks
```sql
CREATE TABLE streaks (
    id BIGINT PRIMARY KEY,
    household_member_id BIGINT NOT NULL,
    current_streak INT UNSIGNED DEFAULT 0,
    longest_streak INT UNSIGNED DEFAULT 0,
    last_activity_date DATE NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

---

# 5. Household Members & Child Safety

## Core Concept: Members ≠ Users

**Key Insight:** Tasks are assigned to **Household Members**, not User Accounts.

This allows:
- Assigning tasks to people who haven't joined yet
- Managing children without them having accounts
- Tracking task history even for placeholders

## Member Statuses

| Status | Description | Has Account? | Who Manages? |
|--------|-------------|--------------|--------------|
| **Linked** | Active user | Yes | Self |
| **Invited** | Awaiting acceptance | No (yet) | Admin |
| **Managed** | Child/dependent | No (never) | Parent |
| **Pending** | Placeholder | No | Admin |

## Member Roles

| Role | Age | Can Have Account? | Task Types |
|------|-----|-------------------|------------|
| **Admin** | 18+ | Required | All |
| **Adult** | 18+ | Optional | All |
| **Teen** | 13-17 | With consent | Age-appropriate |
| **Child** | Under 13 | No | Kid-friendly only |
| **Helper** | 18+ | Optional | Assigned only |

## Child Safety Requirements

### Children (under 13) should NOT have:
- ❌ User accounts
- ❌ Email addresses stored
- ❌ Login credentials
- ❌ Direct app access
- ❌ Any social features

### Children SHOULD have:
- ✅ A "Managed Profile" under parent's account
- ✅ Age-appropriate task assignments only
- ✅ Streaks and achievements (visible to parent)
- ✅ Optional "Kid Mode" view on parent's device

### Kid Mode Features
- Simple PIN access (4 digits)
- Big, friendly UI
- Positive language only
- No settings access
- Cannot view other members' data
- Celebration screens with stars
- Parent controls everything

## Age-Appropriate Tasks

| Task | Adult | Teen | Child (8-12) | Young (5-7) |
|------|-------|------|--------------|-------------|
| Clean oven | ✅ | ❌ | ❌ | ❌ |
| Use chemicals | ✅ | ❌ | ❌ | ❌ |
| Vacuum floors | ✅ | ✅ | ✅ | ❌ |
| Make bed | ✅ | ✅ | ✅ | ✅ |
| Put toys away | ✅ | ✅ | ✅ | ✅ |
| Set table | ✅ | ✅ | ✅ | ✅ |

## Plan Regeneration

Users can regenerate their cleaning plan when:
- New member joins → "Redistribute tasks?"
- Member leaves → "Reassign tasks?"
- New room added → "Add cleaning tasks?"
- After 30 days → "Monthly plan review"

Options:
1. **Regenerate Entire Plan** — AI creates new plan from scratch
2. **Redistribute Tasks Only** — Keep tasks, reassign members
3. **Edit Tasks Manually** — Fine-tune individual tasks

---

# 6. Onboarding Flow

## Steps Overview

1. **Welcome** — App introduction, value proposition
2. **Account Creation** — Email, password, name
3. **Household Type** — Family, Couple, Roommates, Solo
4. **Rooms** — Select which rooms exist in home
5. **Household Members** — Add people who live there
6. **Cleaning Preferences** — Standards, schedules, priorities
7. **AI Generation** — Watch AI create personalized plan
8. **Review Plan** — Edit, adjust, confirm

## Key UX Principles

- **Progress indicator** — Always show step X of Y
- **Skip options** — Allow skipping non-critical steps
- **Back navigation** — Easy to go back and change
- **Save progress** — Don't lose data on refresh
- **Mobile-first** — Designed for phone completion

## Room Selection

Default rooms to choose from:
- 🍳 Kitchen
- 🛁 Bathroom (can add multiple)
- 🛏️ Bedroom (can add multiple)
- 🛋️ Living Room
- 🧺 Laundry Room
- 🌿 Outdoor/Balcony
- 🐕 Pet Areas

Users can:
- Add custom rooms
- Name rooms (e.g., "Master Bath", "Kids' Room")
- Set room count

## Member Addition

During onboarding:
```
┌─────────────────────────────────────────────────────┐
│  Name: Sofia                                        │
│  Role: [Adult ▾]                                    │
│  Email: sofia@email.com (optional)                  │
│                                                     │
│  ☑️ Send invite email when I finish setup            │
└─────────────────────────────────────────────────────┘
```

For children:
```
┌─────────────────────────────────────────────────────┐
│  ⓘ  Children under 13 don't need accounts.         │
│      You'll manage Maria's tasks.                   │
│      Only safe, age-appropriate tasks will          │
│      be assigned.                                   │
└─────────────────────────────────────────────────────┘
```

---

# 7. AI Integration

## Technology

- **Provider:** Anthropic (Claude)
- **SDK:** Laravel AI SDK (`laravel/ai`)
- **Use Cases:** Plan generation, task suggestions, schedule optimization

## Plan Generator Agent

The AI receives:
1. Household type (family, couple, etc.)
2. Room list with categories
3. Member list with roles/ages
4. Cleaning preferences (relaxed/standard/thorough)
5. Schedule preferences (weekdays only, spread evenly, etc.)

The AI returns:
1. List of tasks for each room
2. Suggested frequencies
3. Member assignments (respecting age restrictions)
4. Estimated weekly time commitment

## Prompt Structure

```
You are generating a cleaning schedule for a household.

HOUSEHOLD INFO:
- Type: Family with 2 adults, 2 children (ages 8 and 13)
- Rooms: Kitchen, 2 Bathrooms, 3 Bedrooms, Living Room
- Standard: Thorough cleaning preferred
- Schedule: Spread tasks evenly throughout week

CONSTRAINTS:
- Children under 13: Only kid-friendly tasks (making bed, putting toys away)
- Teens 13-17: Can do most tasks except chemicals
- Adults: Any task

Generate a complete cleaning plan with:
1. Task name
2. Room
3. Frequency (daily, weekly, monthly, etc.)
4. Estimated minutes
5. Suggested assignee
6. Age suitability tag
```

## Future AI Features

- Smart rescheduling when tasks are missed
- Seasonal task suggestions
- Efficiency recommendations
- Natural language task creation ("Add vacuuming to Maria's tasks")

---

# 8. Meal Planning (Future)

## Status: Phase 2+

Meal planning will be added after core cleaning features are stable.

## Photography Philosophy

**"Warm, honest, home-cooked"** — Not stock photography, not Instagram-perfect.

```css
/* Photo treatment filter */
filter: 
  saturate(0.9)     /* Slightly desaturated */
  contrast(1.05)    /* Gentle contrast boost */
  sepia(0.08)       /* Warm shift */
  brightness(1.02); /* Lift shadows */
```

## Integration with Cleaning

- Unified "Today" view shows both cleaning tasks and meals
- Shared progress tracking
- Combined achievements possible

## Meal-Specific Features

- Weekly meal plan grid
- Recipe cards with photos
- Ingredient availability tracking
- Shopping list generation
- Cooking mode (step-by-step)

## Meal Type Colors

```css
--color-breakfast: #f59e0b;  /* Amber */
--color-lunch: #84cc16;      /* Green */
--color-dinner: #8b5cf6;     /* Purple */
--color-snack: #ec4899;      /* Pink */
```

---

# 9. Monetization

## Model: Free for Users, Partner Services

**Kasana is free forever.** No subscription, no premium tier, no ads.

### Revenue Source: Partner Marketplace (Future)

When users want help, Kasana connects them with vetted partners:

- 🧹 **Cleaning Services** — Professional deep cleaning
- 🔧 **Home Repairs** — Handyman services
- 🥗 **Meal Kits** — Delivered ingredients with recipes
- 🛒 **Grocery Delivery** — Order ingredients from meal plans

### How It Works

1. User uses Kasana for free
2. User discovers they need help (e.g., deep clean before guests)
3. Kasana shows partner option: "Book a professional cleaning?"
4. User books through Kasana
5. Partner pays Kasana a referral fee

### User Promise

- **No pressure** — Partners are suggestions, never requirements
- **No data selling** — User data never sold to advertisers
- **No hidden fees** — The app remains 100% free
- **User choice** — Opt-in only, no spam

### Landing Page Messaging

```
Why is Kasana free?

We're building partnerships with trusted home services.
When you need extra help — like a deep clean or 
meal delivery — we'll connect you with vetted providers.

You choose if and when to use them.
No pressure. No hidden fees. No ads.
```

---

# 10. UI Prototypes Reference

## Available Prototype Files

| File | Description |
|------|-------------|
| `kasana-landing-page.jsx` | Marketing website with all sections |
| `kasana-prototype.jsx` | Core app screens (dashboard, tasks) |
| `kasana-registration.jsx` | Complete onboarding wizard |
| `kasana-members-prototype.jsx` | Member management + Kid Mode |
| `kasana-meal-planning.jsx` | Meal planning screens (future) |

## Landing Page Sections

1. **Navigation** — Logo, links, CTA
2. **Hero** — Headline, subheadline, mockup
3. **Trust Bar** — "Featured in" logos
4. **Stats** — 2min setup, streaks, completion rates
5. **Features** — 6 feature cards
6. **How It Works** — 3-step process
7. **Testimonials** — Customer quotes
8. **Why It's Free** — Partner model explanation
9. **CTA Banner** — Final conversion
10. **Footer** — Links, social, language

## App Screens

### Dashboard
- Today's progress ring
- Due tasks list
- Streak counter
- Household overview

### Task Detail
- Task info
- History
- Rotation settings
- Edit options

### Member Management
- Member list with status badges
- Member detail views
- Invite flow
- Kid mode settings

### Kid Mode
- Profile selection
- PIN entry
- Simple task list
- Celebration screens

---

# 11. Phase Plan

## Phase 1: Foundation ✓
- [x] Define tech stack
- [x] Create design system
- [x] Define data model
- [x] Create enums
- [x] Design onboarding flow
- [x] Design landing page

## Phase 2: Core Development
- [ ] Scaffold Laravel 12 + React
- [ ] Install Filament + Laravel AI SDK
- [ ] Create all migrations
- [ ] Create all models
- [ ] TaskTemplate seeder
- [ ] Translation files (en, pt)

## Phase 3: Auth & Households
- [ ] Registration → onboarding redirect
- [ ] Household CRUD actions
- [ ] Invite system
- [ ] Household switching
- [ ] Member management

## Phase 4: AI Onboarding
- [ ] PlanGenerator agent
- [ ] Onboarding wizard (React)
- [ ] Plan review UI
- [ ] CreateHouseholdFromPlan action

## Phase 5: Task Engine
- [ ] "My Tasks" dashboard
- [ ] Household dashboard
- [ ] CompleteTask action
- [ ] Task rotation logic
- [ ] Overdue tracking
- [ ] Streak system

## Phase 6: Kid Mode
- [ ] Managed profiles
- [ ] Kid Mode PIN system
- [ ] Simplified task view
- [ ] Celebration screens
- [ ] Parent controls

## Phase 7: Polish & Deploy
- [ ] Notifications
- [ ] Activity log
- [ ] Laravel Cloud deployment
- [ ] NativePHP exploration

## Phase 8: Meal Planning (Future)
- [ ] Recipe database
- [ ] Meal plan grid
- [ ] Shopping lists
- [ ] Cooking mode

---

# Quick Reference

## Brand

- **Name:** Kasana
- **Domain:** kasana.app
- **Tagline:** "Home management, simplified"
- **Colors:** Terracotta (#dc7046), Sage (#7a9a7d), Stone grays

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Dark mode first | Yes | Modern, easier on eyes, stands out |
| Free model | Yes | Lower barrier, partner monetization |
| Children accounts | No | Privacy, safety, COPPA compliance |
| AI onboarding | Yes | Key differentiator, fast setup |
| Separate meals module | Phase 2+ | Focus on core first |

## Tech Summary

```
Laravel 12 + Inertia.js + React + TypeScript
ShadCN UI + Tailwind CSS
Filament (admin) + Laravel AI SDK (Anthropic)
Laravel Cloud deployment
```

---

*Kasana Project Knowledge v2.0*  
*February 2026*
