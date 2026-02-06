# Kasana Project Documentation

**Last Updated**: February 6, 2026

This directory contains all planning documents, specifications, and prototypes for the Kasana project.

---

## 📚 Main Documents

### 1. Blueprint (Architecture)

**File:** `blueprint.md` (69KB)  
**Purpose:** High-level architecture, tech stack, coding standards  
**Audience:** Developers, architects  
**When to Read:** First time setup, understanding overall architecture

**Contains:**

- Tech stack (Laravel 12, React 19, Inertia v2, etc.)
- Coding standards (Actions, Enums, Migrations, etc.)
- Database schema overview
- Testing conventions

---

### 2. Registration & Onboarding Implementation Plan ⭐ NEW

**File:** `registration-onboarding-implementation.md` (40KB+)  
**Purpose:** Complete implementation guide for user registration and onboarding  
**Audience:** Developers implementing the onboarding flow  
**Status:** Planning complete, ready for implementation

**Contains:**

- Complete user journey (10 screens)
- 7-sprint breakdown (11-16 days estimated)
- 42 new files to create
- Actions inventory (5 existing + 6 new)
- Testing strategy (unit, feature, browser)
- 10 critical decisions with recommendations

**Sprints:**

1. Foundation & Actions (2-3 days)
2. Backend Controllers (2-3 days)
3. Frontend Components (1-2 days)
4. Frontend Pages 1-3 (2 days)
5. Frontend Pages 4-5+ (2 days)
6. Preview & Integration (1-2 days)
7. Polish & Testing (1-2 days)

**When to Read:**

- Before starting registration/onboarding implementation
- When adding new onboarding steps
- When debugging onboarding flow

---

### 3. Design System

**File:** `design-system.md` (26KB)  
**Purpose:** Complete design system specification  
**Audience:** Frontend developers, designers  
**When to Read:** Before building UI components

**Contains:**

- Color system (Terracotta, Sage, Stone)
- Typography (Outfit, Plus Jakarta Sans, JetBrains Mono)
- Component hierarchy (Atoms, Molecules, Organisms)
- Animation guidelines
- 12-week implementation plan

---

### 4. Implementation Status

**File:** `IMPLEMENTATION_STATUS.md` (16KB)  
**Purpose:** Track design system component build progress  
**Audience:** Frontend developers  
**Status:** Weeks 1-4 complete (Atoms + Progress Molecules)

**Contains:**

- Week-by-week progress (Weeks 1-12)
- Components built (9 atoms + 2 molecules)
- Next steps and priorities
- Storybook navigation guide

**Current Progress:**

- ✅ Week 1: Design Tokens (100%)
- ✅ Week 2: Typography Atoms (60% - Icon atoms remaining)
- ✅ Week 3: Input Atoms (100%)
- ✅ Week 4: Progress Molecules (100%)
- ⏳ Week 5: Task Molecules (Next)

---

### 5. Storybook Implementation

**File:** `storybook-implementation.md` (50KB)  
**Purpose:** Storybook setup and component documentation guide  
**Audience:** Frontend developers building components  
**When to Read:** Before adding new components to Storybook

**Contains:**

- Storybook setup instructions
- Story writing guidelines
- Component examples
- Testing patterns

---

### 6. Session Summary

**File:** `SESSION_SUMMARY.md` (15KB)  
**Purpose:** Most recent session recap and quick reference  
**Audience:** Anyone catching up on recent work  
**Status:** Updated February 6, 2026

**Contains:**

- What was accomplished in the last session
- Key decisions made
- Next steps
- Quick links

---

### 7. Design System + Storybook Integration

**File:** `design-system-storybook-integration.md` (17KB)  
**Purpose:** Integration guide for design system and Storybook  
**Audience:** Frontend developers  
**When to Read:** Setting up new development environment

---

## 🎨 Prototypes

**Directory:** `prototypes/`

### 1. Registration Flow Prototype

**File:** `prototypes/kasana-registration.jsx` (1085 lines)  
**Purpose:** Complete registration and onboarding UI reference  
**Status:** Source of truth for all onboarding UI

**Contains:**

- Welcome screen
- Registration form (with social auth buttons)
- 5 onboarding steps
- AI generating screen
- Plan preview screen
- Success screen

**Components Defined:**

- `Button`, `Input`, `ProgressBar`, `OptionCard`, `CounterInput`, `MemberInput`

---

### 2. Main App Prototype

**File:** `prototypes/kasana-prototype.jsx` (559 lines)  
**Purpose:** Main app UI reference (dashboard, tasks, etc.)  
**Status:** Source of truth for dashboard and task management UI

**Contains:**

- Dashboard layout
- Task cards with animations
- Progress ring
- Streak badge
- Room cards
- Member rows
- Bottom navigation
- Celebration modal

**Components Defined:**

- `ProgressRing`, `TaskCard`, `RoomCard`, `StreakBadge`, `MemberRow`, `BottomNav`, `CelebrationModal`

---

## 🗺️ Document Relationships

```
blueprint.md (Architecture)
    ↓
registration-onboarding-implementation.md (Feature Spec)
    ↓
    ├── prototypes/kasana-registration.jsx (UI Reference)
    ├── design-system.md (Design Tokens)
    └── IMPLEMENTATION_STATUS.md (Component Status)
            ↓
        storybook-implementation.md (Component Docs)
```

---

## 🚀 Quick Navigation

### For Backend Developers

1. **Starting registration/onboarding work?**
    - Read: `registration-onboarding-implementation.md`
    - Reference: `blueprint.md` (coding standards)
    - Start: Sprint 1 (Foundation & Actions)

2. **Need to understand coding standards?**
    - Read: `blueprint.md` sections:
        - Action Classes
        - Enums
        - Migrations
        - Testing

3. **Need to add a new model?**
    - Reference: `blueprint.md` → Models section
    - Follow: Query Classes pattern (no scopes)

---

### For Frontend Developers

1. **Starting UI component work?**
    - Read: `design-system.md`
    - Check: `IMPLEMENTATION_STATUS.md` (what's already built)
    - Reference: `prototypes/` (UI specifications)
    - View: Storybook at `http://localhost:6006`

2. **Building onboarding pages?**
    - Read: `registration-onboarding-implementation.md` → Sprint 4-5
    - Reference: `prototypes/kasana-registration.jsx`
    - Use: Components from Sprint 3

3. **Need design tokens (colors, fonts, spacing)?**
    - Reference: `resources/css/app.css` (Tailwind v4 tokens)
    - Colors: Terracotta (primary), Sage (secondary), Stone (neutrals)
    - Fonts: Outfit (display), Plus Jakarta Sans (body), JetBrains Mono (mono)

---

### For QA / Testing

1. **Need to test registration/onboarding?**
    - Read: `registration-onboarding-implementation.md` → Testing Strategy
    - User flow: Welcome → Register → 5 Steps → Preview → Dashboard
    - Expected time: < 3 minutes

2. **Need to test design system components?**
    - Open: Storybook at `http://localhost:6006`
    - Reference: `IMPLEMENTATION_STATUS.md` (what's built)
    - Check: Dark/light mode toggle

---

## 📊 Project Status Overview

### Backend Progress

| Feature                  | Status      | Files | Tests         |
| ------------------------ | ----------- | ----- | ------------- |
| Models (8)               | ✅ Complete | 8     | 100% coverage |
| Query Classes (5)        | ✅ Complete | 5     | 100% coverage |
| User CRUD Actions        | ✅ Complete | 3     | 100% coverage |
| Household Invite Actions | ✅ Complete | 4     | 100% coverage |
| Onboarding Actions       | ⏳ Planned  | 6     | Sprint 1      |
| Onboarding Controllers   | ⏳ Planned  | 7     | Sprint 2      |

### Frontend Progress

| Feature               | Status      | Components | Tests      |
| --------------------- | ----------- | ---------- | ---------- |
| Design Tokens         | ✅ Complete | App.css    | N/A        |
| Typography Atoms      | ⏳ 60%      | 3          | Storybook  |
| Input Atoms           | ✅ Complete | 3          | Storybook  |
| Progress Molecules    | ✅ Complete | 2          | Storybook  |
| Onboarding Components | ⏳ Planned  | 4          | Sprint 3   |
| Onboarding Pages      | ⏳ Planned  | 7          | Sprint 4-6 |

### Testing Progress

| Test Type        | Status     | Count    | Coverage |
| ---------------- | ---------- | -------- | -------- |
| Unit Tests       | ✅ Passing | 474      | 100%     |
| Feature Tests    | ✅ Passing | Included | 100%     |
| Browser Tests    | ✅ Passing | Included | N/A      |
| Total Assertions | ✅ Passing | 1314+    | N/A      |

---

## 🎯 Current Focus

**Phase:** Planning → Implementation  
**Feature:** Registration & Onboarding  
**Sprint:** Sprint 1 (Foundation & Actions)  
**Duration:** 2-3 days  
**Files:** 5 actions + 5 tests

**Next Steps:**

1. Create branch: `feature/registration-onboarding`
2. Build 5 Action classes
3. Write unit tests for each
4. Run: `composer test`
5. Commit when Sprint 1 complete

---

## 📝 How to Update These Docs

### After completing a sprint:

1. **Update** `registration-onboarding-implementation.md`:
    - Mark sprint as complete
    - Update progress percentages
    - Add any learnings or changes

2. **Update** `IMPLEMENTATION_STATUS.md` (if design system work):
    - Mark week/component as complete
    - Update component count
    - Add new Storybook links

3. **Update** `SESSION_SUMMARY.md`:
    - Document what was accomplished
    - Note any decisions made
    - Add next steps

4. **Update** this `README.md`:
    - Update "Current Focus" section
    - Update progress tables
    - Update file counts

---

## 🔗 External Links

- **GitHub Repo:** [Private - kasana-app/kasana]
- **Storybook:** http://localhost:6006
- **Local Dev:** https://kasana.test
- **Laravel Docs:** https://laravel.com/docs/12.x
- **Inertia Docs:** https://inertiajs.com
- **Pest Docs:** https://pestphp.com

---

## 💡 Tips

### Before Starting New Work

1. ✅ Read relevant documentation
2. ✅ Check `IMPLEMENTATION_STATUS.md` for component status
3. ✅ Review prototypes for UI specifications
4. ✅ Check `blueprint.md` for coding standards
5. ✅ Run `composer test` to ensure clean baseline

### During Development

1. ✅ Reference prototypes constantly
2. ✅ Write tests as you go (not after)
3. ✅ Run `composer test:lint` frequently
4. ✅ Commit small, focused changes
5. ✅ Update documentation as you learn

### Before Committing

1. ✅ Run `composer test` (all tests pass)
2. ✅ Run `composer test:lint` (style check)
3. ✅ Check Storybook (if frontend work)
4. ✅ Review prototype match (if UI work)
5. ✅ Update relevant documentation

---

**Questions?** Check `SESSION_SUMMARY.md` for recent context or `registration-onboarding-implementation.md` for detailed implementation guidance.

**Ready to code?** Start with Sprint 1 of the registration & onboarding plan! 🚀
