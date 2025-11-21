# Story Adventure - Main Menu Design Document

## Document Organization

> **Note**: The prefix `0_` indicates this is a **root-level design document**. The numbering system is used to organize design documents hierarchically:
> - `0_` = Root level (main navigation and core structure)
> - `1_` = First-level menu items (e.g., Dashboard, Create Story)
> - `2_` = Second-level features (e.g., Story Reading, Chapter Navigation)
> - `3_` = Third-level components (e.g., Choice Selector, Progress Tracker)

## Overview
This document outlines the main navigation menu structure, user interface hierarchy, and navigation flow for the Story Adventure web application MVP.

---

## Main Navigation Menu

### Suggested Menu Structure

```
┌─────────────────────────────────────────┐
│ [Logo] Story Adventure                  │
├─────────────────────────────────────────┤
│ 🏠 Dashboard                            │
│ ✨ Create Story                         │
│ 📚 My Stories                           │
│ 🔍 Browse                               │
│ ─────────────────────────               │
│ 👤 Profile                              │
│ ⚙️  Settings                            │
│ ❓ Help                                  │
│ ─────────────────────────               │
│ 🚪 Logout                               │
└─────────────────────────────────────────┘
```

### Menu Categories

#### Primary Navigation (Core Features)
1. **Dashboard / Home** 📊
2. **Create Story** ✨
3. **My Stories** 📚
4. **Browse/Discover** 🔍

#### Secondary Navigation (User Management)
5. **Profile** 👤
6. **Settings** ⚙️
7. **Help/Support** ❓

#### Utility
8. **Logout** 🚪

---

## 1. Dashboard / Home

### Purpose
Central hub for user's story adventure experience, showing personalized content and quick access to ongoing activities.

### Components
- Welcome header with user name
- Continue reading section (last active story)
- Recommended stories carousel
- Quick stats widget (stories completed, total reading time)
- Recent activity feed

### Layout Structure
```
[To be expanded]
```

---

## 2. Create Story

### Purpose
Guided wizard to configure and generate a new interactive story.

### Components
- Step-by-step creation wizard
- Hero configuration form
- Story parameters (genre, length, difficulty, age rating)
- Custom prompt input (optional)
- Preview and confirmation
- Generation progress indicator

### Layout Structure
```
[To be expanded]
```

---

## 3. My Stories

### Purpose
Library view of all user's stories organized by status and metadata.

### Components
- Tab navigation (Active, Completed, Bookmarked)
- Story cards with thumbnails
- Filter controls (genre, difficulty, length)
- Sort options (date, playtime, progress)
- Search functionality
- Pagination or infinite scroll

### Layout Structure
```
[To be expanded]
```

---

## 4. Browse/Discover

### Purpose
Explore and discover new stories based on various criteria.

### Components
- Category cards (genre-based)
- Filter sidebar (genre, difficulty, length)
- Featured stories section
- Popular stories section
- Recently added section
- Story preview cards
- Pagination

### Layout Structure
```
[To be expanded]
```

---

## 5. Profile

### Purpose
User account information, preferences, and activity history.

### Components
- Profile header (avatar, name, email)
- User statistics dashboard
- Reading preferences
- Account information
- Activity history timeline
- Achievement badges (if implemented)
- Edit profile form

### Layout Structure
```
[To be expanded]
```

---

## 6. Settings

### Purpose
Application configuration and user preferences.

### Components
- Theme selector (light/dark mode)
- Font size adjustment
- Notification preferences
- Privacy settings
- Account settings
- Data management (export/delete)

### Layout Structure
```
[To be expanded]
```

---

## 7. Help/Support

### Purpose
User assistance, documentation, and support resources.

### Components
- FAQ accordion
- Getting started guide
- Feature tutorials
- Contact support form
- Documentation links
- Video tutorials (if available)

### Layout Structure
```
[To be expanded]
```

---

## 8. Story Reading Interface

### Purpose
Dedicated interface for reading and interacting with story chapters.

### Components
- Chapter title and number
- Chapter illustration
- Narrative text with formatting
- Choice buttons (2-5 options)
- Progress indicator
- Navigation controls (back, bookmarks, settings)
- Story state display (inventory, relationships)

### Layout Structure
```
[To be expanded]
```

---

## Authentication Pages

### Login Page
- Email/password form
- Social login buttons (Google, Apple)
- Forgot password link
- Register link

### Registration Page
- Email/password form
- Profile setup (name, preferences)
- Terms acceptance
- Social registration options

### Password Reset
- Email input
- Reset confirmation
- New password form

---

## Responsive Design Considerations

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile Adaptations
- Collapsible sidebar navigation → hamburger menu
- Horizontal carousels → vertical scrolling
- Simplified layouts
- Touch-optimized controls

---

## Navigation Flow Diagram

```
[To be added - flow between pages]
```

---

## Component Library

### UI Components (shadcn/ui)
- Button
- Card
- Input
- Select
- Slider
- Tabs
- Dialog/Modal
- Tooltip
- Progress
- Skeleton (loading states)
- Toast (notifications)

### Custom Components
- StoryCard
- ChapterViewer
- ChoiceSelector
- RecommendationCarousel
- ProgressTracker
- HeroBuilder
- StoryWizard

---

## State Management

### Global State (Zustand)
- Authentication state
- User profile
- Active story/chapter
- UI preferences (theme, font size)

### Server State (React Query)
- Stories list
- Story details
- Chapter content
- Recommendations
- User statistics

---

## Accessibility Features

- Keyboard navigation support
- ARIA labels and roles
- Focus management
- Screen reader compatibility
- High contrast mode
- Font scaling support

---

## Next Steps

Each menu section will be expanded with:
1. Detailed component breakdown
2. User interaction flows
3. Business logic in Gherkin format
4. API endpoint requirements
5. State management requirements

---

*Document Status: Initial Draft*
*Last Updated: November 21, 2025*
