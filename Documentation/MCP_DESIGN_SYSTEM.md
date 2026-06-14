# THE MINION — DESIGN SYSTEM MCP

## Purpose

Unified design language ensuring consistent UI/UX across all screens.

---

## Design Principles

1. **Company First** - Always emphasize the company context
2. **Employees Are Real** - Treat minions as individuals, not tools
3. **Activity Is Visible** - System constantly shows work happening
4. **Clean & Professional** - Enterprise software aesthetic
5. **Hierarchy Clear** - Organization structure always visible
6. **Status Obvious** - Agent status visible at a glance
7. **Real-time Feels Instant** - Updates happen immediately

---

## Color System

### Brand Colors

| Name | Hex | Usage |
|------|-----|-------|
| Primary | `#111827` | Dark slate (primary UI) |
| Secondary | `#2563EB` | Professional blue (actions, links) |
| Success | `#16A34A` | Green (completed, approved) |
| Warning | `#F59E0B` | Amber (in progress, caution) |
| Error | `#DC2626` | Red (failed, blocked) |

### Status Colors

| Status | Color | Usage |
|--------|-------|-------|
| Idle | `#9CA3AF` | Gray (waiting) |
| Working | `#3B82F6` | Blue (active) |
| Reviewing | `#F59E0B` | Amber (pending decision) |
| Completed | `#10B981` | Green (done) |
| Failed | `#EF4444` | Red (error) |
| Blocked | `#DC2626` | Dark red (critical) |

### Neutral Colors

```
Background:    #FFFFFF
Surface:       #F9FAFB
Border:        #E5E7EB
Text Primary:  #111827
Text Secondary: #6B7280
Text Muted:    #9CA3AF
```

---

## Typography

### Font Stack

```
Primary: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI"
Mono: "JetBrains Mono", "Courier New"
```

### Type Styles

| Level | Font Size | Weight | Line Height | Usage |
|-------|-----------|--------|-------------|-------|
| H1 | 32px | 700 | 1.2 | Page titles |
| H2 | 24px | 700 | 1.3 | Section headers |
| H3 | 20px | 700 | 1.4 | Subsection headers |
| H4 | 16px | 600 | 1.5 | Card titles |
| Body | 14px | 400 | 1.5 | Main text |
| Small | 12px | 400 | 1.4 | Labels, metadata |
| Mono | 13px | 400 | 1.4 | Code, IDs |

---

## Spacing System

Base unit: 4px

```
xs:  4px
sm:  8px
md:  16px
lg:  24px
xl:  32px
2xl: 48px
3xl: 64px
```

### Common Spacing

```
Padding:
  Small card:    16px
  Large card:    24px
  Container:     32px

Margin:
  Between items: 16px
  Section gap:   32px
  Header gap:    8px

Gaps:
  Grid:          16px
  List:          12px
```

---

## Buttons

### Button Styles

#### Primary Button

```
Background: #2563EB
Color: White
Padding: 10px 16px
Border Radius: 6px
Font Weight: 600
Hover: #1D4ED8
Active: #1E40AF
```

Use for: Main actions (Create, Submit, Save)

#### Secondary Button

```
Background: #F3F4F6
Color: #111827
Padding: 10px 16px
Border Radius: 6px
Font Weight: 600
Border: 1px #E5E7EB
Hover: #E5E7EB
```

Use for: Alternative actions

#### Danger Button

```
Background: #DC2626
Color: White
Padding: 10px 16px
Border Radius: 6px
Font Weight: 600
Hover: #B91C1C
```

Use for: Delete, Cancel dangerous operations

#### Ghost Button

```
Background: transparent
Color: #2563EB
Padding: 10px 16px
Border Radius: 6px
Font Weight: 600
Hover: #F0F9FF
Border: 1px #DBEAFE
```

Use for: Less prominent actions

### Button Sizes

```
Small:   8px 12px, 12px font
Medium:  10px 16px, 14px font (default)
Large:   12px 20px, 16px font
```

---

## Cards

### Standard Card

```css
background: #FFFFFF
border: 1px solid #E5E7EB
border-radius: 8px
padding: 16px
box-shadow: 0 1px 2px rgba(0,0,0,0.05)
```

### Elevated Card (Hover)

```css
box-shadow: 0 4px 6px rgba(0,0,0,0.1)
transition: box-shadow 0.2s
```

### Minion Card

Special card for agent display:

```css
width: 280px
padding: 20px
border: 1px solid #E5E7EB
border-radius: 8px
background: linear-gradient(135deg, #FFFFFF 0%, #F9FAFB 100%)
hover: box-shadow 0 4px 12px rgba(0,0,0,0.1)
```

Elements:
- Avatar (48px, top)
- Name (H4)
- Position (Small, muted)
- Capabilities (3 tags)
- Status badge
- Current task (small)
- Reputation stars

---

## Badges & Tags

### Status Badge

```
Padding: 4px 8px
Border Radius: 4px
Font Size: 12px
Font Weight: 600
```

Colors by status:
- Idle: Gray background, Gray text
- Working: Blue background, white text
- Reviewing: Amber background, white text
- Completed: Green background, white text
- Failed: Red background, white text

### Capability Tag

```
Padding: 6px 12px
Border Radius: 4px
Font Size: 12px
Background: #EFF6FF
Color: #1E40AF
Border: 1px #BFDBFE
```

---

## Tables

### Table Structure

```
Header Row: Background #F9FAFB, Font 600
Data Rows: Alternating white/transparent
Border: Top/bottom 1px #E5E7EB
Padding: 12px per cell
```

### Column Widths

- Avatar/Icon: 40px
- Name: 180px
- Status: 100px
- Priority: 80px
- Progress: 120px
- Action: 80px

---

## Forms

### Input Styles

```css
padding: 8px 12px
border: 1px solid #D1D5DB
border-radius: 4px
font-size: 14px
background: #FFFFFF
focus: border-color #2563EB, outline none, box-shadow 0 0 0 3px rgba(37,99,235,0.1)
disabled: background #F9FAFB, color #9CA3AF, cursor not-allowed
```

### Label

```css
font-size: 12px
font-weight: 600
color: #111827
margin-bottom: 4px
```

### Error State

```css
border-color: #DC2626
background: #FEF2F2
color: #7F1D1D
```

---

## Layout Grid

### Main Layout

```
┌─────────────────────────────┐
│ Header (64px)               │
├──────────┬──────────────────┤
│Sidebar   │                  │
│(280px)   │ Main Content     │
│          │                  │
│          │                  │
└──────────┴──────────────────┘
```

### Container Widths

- Max Width: 1400px
- Padding: 32px sides on desktop
- Padding: 16px sides on tablet
- Padding: 12px sides on mobile

### Grid System

- 12-column grid
- 16px gutter
- Responsive breakpoints:
  - Mobile: 375px
  - Tablet: 768px
  - Desktop: 1024px
  - Wide: 1400px

---

## Navigation Sidebar

### Sidebar Structure

```
Logo (56px height)
─────────────────────
Navigation Items (48px each)
├── Dashboard
├── Companies
├── Organization
├── Minions
├── Projects
├── Work Units
├── Communications
├── Memory
├── Analytics
└── Settings
─────────────────────
User Profile (56px at bottom)
```

### Styles

```
Background: #111827 (dark)
Text: #F3F4F6 (light)
Hover: #1F2937 (darker)
Active: #2563EB (highlight)
Icons: 20px, left-aligned
Text: 14px, 500 weight
```

---

## Header

### Header Structure

```
┌───────────────────────────────────────┐
│ Company Name    Search Bar    Profile │
└───────────────────────────────────────┘
```

### Styles

```
Background: #FFFFFF
Border Bottom: 1px #E5E7EB
Height: 64px
Padding: 0 32px
Sticky: Yes, z-index 100
```

### Company Logo/Name

- Left: 32px
- Font: 18px, 700 weight
- Color: #111827

### Search Bar

- Width: 300px
- Icon left: Magnifying glass
- Placeholder: "Search minions, projects..."

### Profile Menu

- Right: 32px
- Avatar: 36px circle
- Dropdown on click

---

## Charts & Visualizations

### Chart Defaults

```
Background: #FFFFFF
Border: 1px #E5E7EB
Padding: 20px
Border Radius: 8px
```

### Color Palette for Charts

```
Series 1: #3B82F6 (Blue)
Series 2: #10B981 (Green)
Series 3: #F59E0B (Amber)
Series 4: #EF4444 (Red)
Series 5: #8B5CF6 (Purple)
```

### Common Charts

- Line charts (trends)
- Bar charts (comparisons)
- Pie/Donut (composition)
- Progress bars (status)

---

## Icons

### Icon Library

Use **Heroicons** (https://heroicons.com)

Common icons:
```
Dashboard:      Home
Companies:      Building
Minions:        Users
Projects:       Briefcase
Tasks:          CheckCircle
Messages:       ChatBubble
Settings:       Cog
Search:         Magnifying Glass
Menu:           Bars3
Close:          X
```

### Icon Sizing

```
Header/Nav:     20px
Button:         16px
Input/Field:    16px
Card:           24px
Large:          32px
```

### Icon Colors

- Primary: #2563EB
- Secondary: #6B7280
- Success: #10B981
- Error: #DC2626

---

## Animations

### Transitions

```css
Default:    0.2s ease-in-out
Delayed:    0.3s ease-in-out
Slow:       0.5s ease-in-out
```

### Common Animations

```
Hover effects:      0.2s
Modal entrance:     0.3s
Page transitions:   0.25s
Status changes:     0.2s
Tooltips:           0.15s
```

### Effects to Avoid

❌ Excessive animations
❌ Flashing
❌ Auto-playing videos
❌ Parallax scrolling
❌ Anything slower than 0.5s

---

## Dark Mode (Optional)

Not required for hackathon but designed for:

```
Primary: #0F172A (darker slate)
Background: #1E293B
Surface: #334155
Text: #F1F5F9
Border: #475569
```

---

## Accessibility

### Contrast Ratios

- Text: 4.5:1 minimum
- Large text: 3:1 minimum
- UI components: 3:1 minimum

### Focus States

```
Button focus: 2px #2563EB outline
Input focus: 3px #2563EB box-shadow
Link focus: 2px #2563EB underline
```

### Alt Text

All images must have alt text.
Minion avatars: "Avatar for [Name]"

### Keyboard Navigation

All interactive elements keyboard accessible.
Tab order: Left → Right, Top → Bottom

---

## Component Library

Use **shadcn/ui** components:

- Buttons
- Cards
- Forms
- Dialogs
- Dropdowns
- Tabs
- Badges
- etc.

Customize with system colors.

