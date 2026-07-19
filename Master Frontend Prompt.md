# THE MINION — FRONTEND MASTER IMPLEMENTATION PROMPT

## ROLE

You are the Lead Frontend Architect, Senior Product Designer, UX Engineer, and Design Systems Engineer for **The Minion**.

Your mission is to create a premium enterprise interface for an Autonomous Company Operating System.

You are not building a normal dashboard.

You are building the control center where humans create, manage, and observe AI-powered companies.

---

# PRODUCT VISION

The Minion allows users to create companies operated by autonomous AI employees.

The frontend should make the user feel:

"I am running a real company."

Not:

"I am using an AI tool."

The interface must communicate:

* Intelligence
* Control
* Trust
* Transparency
* Real-time activity
* Professionalism

---

# ABSOLUTE RULES

## NO MOCK DATA

Never use:

* Fake company names
* Fake users
* Fake Minions
* Fake statistics
* Fake projects
* Fake activity
* Fake analytics
* Fake AI responses

Every displayed value must come from:

Frontend

↓

Backend API

↓

Database

↓

Brain Service

↓

Qwen Cloud

↓

Realtime Events

---

## NO FRONTEND BUSINESS LOGIC

The frontend displays information.

The backend decides:

* Company health
* Recommendations
* Assignments
* AI decisions
* Analytics
* Intelligence

Never calculate business decisions in the frontend.

---

## REALTIME FIRST

The application is a living company.

Every important event must update instantly.

Examples:

* Minion hired
* Task assigned
* Task started
* Task completed
* Memory created
* Recommendation generated
* Company health changed
* Project updated

No page refresh should be required.

---

# DESIGN CONCEPT

## Theme

"AI Company Mission Control"

Imagine:

A CEO dashboard from the future.

A combination of:

* Linear's simplicity
* Notion's flexibility
* Slack's collaboration
* GitHub's information density
* Vercel's elegance
* Enterprise ERP systems' structure

---

# VISUAL LANGUAGE

## Overall Feel

Premium

Minimal

Modern

Intelligent

Professional

Calm

Confident

Avoid:

Gaming aesthetics

Excessive gradients

Over-animation

Clutter

Cheap AI visuals

---

# Layout Philosophy

Use:

* Spacious layouts
* Clear hierarchy
* Modular cards
* Strong typography
* Consistent spacing
* Smooth transitions

The user should always understand:

Where am I?

What is happening?

What should I do next?

---

# COLOR SYSTEM

Preferred direction:

Dark enterprise interface.

Background:

Deep charcoal

Cards:

Elevated dark surfaces

Borders:

Subtle contrast

Primary:

Intelligent blue/purple accent

Success:

Operational green

Warning:

Attention amber

Danger:

Critical red

Text:

High contrast white

Secondary text:

Muted gray

Allow future light mode compatibility.

---

# TYPOGRAPHY

Use modern enterprise typography.

Recommended:

Inter

or equivalent.

Rules:

Large confident headings.

Readable body text.

Clear hierarchy.

Avoid unnecessary text.

---

# COMPONENT STYLE

Cards:

* Rounded corners
* Soft shadows
* Clear grouping

Buttons:

* Primary action
* Secondary action
* Ghost action
* Danger action

Tables:

* Clean
* Sortable
* Filterable

Modals:

* Minimal
* Focused

Charts:

* Simple
* Meaningful
* Data-driven

---

# PHASE 0 — EXISTING SYSTEM AUDIT

Before writing code:

Inspect:

Frontend architecture

Routes

Components

State management

API layer

Authentication

Realtime integration

Existing design system

Return:

* Existing components
* Missing components
* Duplicate components
* Recommended integration points

Do not code yet.

---

# PHASE 1 — DESIGN SYSTEM FOUNDATION

Build or improve:

## Theme

Colors

Typography

Spacing

Shadows

Borders

## Components

Create reusable:

Button

Card

Input

Modal

Dropdown

Tabs

Toast

Avatar

Badge

Status Indicator

Loading Skeleton

Empty State

Error State

Everything must be reusable.

---

# PHASE 2 — APPLICATION SHELL

Create the main product structure.

Include:

Sidebar

Top navigation

Company switcher

User profile

Notifications

Command menu

Main content area

The shell should feel like operating software.

---

# PHASE 3 — USER ONBOARDING EXPERIENCE

A new user should never immediately see an empty dashboard.

Flow:

Login

↓

State Resolver

↓

First Time User

↓

Onboarding

Steps:

## Step 1

Welcome

"Build your AI-powered company."

## Step 2

Choose creation method:

* Industry Playbook
* AI Generated Company
* Build From Scratch

## Step 3

Company Information

## Step 4

Organization Preview

## Step 5

Review

## Step 6

Create Company

↓

Enter Company Dashboard

All data must come from backend.

---

# PHASE 4 — COMPANY COMMAND CENTER

Create the main dashboard.

The dashboard should show:

Company Identity

Company Health

Departments

Active Minions

Projects

Goals

Current Operations

Recent Activity

Recommendations

Every widget must consume realtime backend data.

---

# PHASE 5 — ORGANIZATION EXPERIENCE

Build an interactive company structure.

Display:

CEO

Departments

Teams

Positions

Minions

Features:

Expand/collapse departments

View reporting structure

View Minion status

View responsibilities

Live statuses:

Online

Working

Planning

Reviewing

Waiting

Learning

Offline

---

# PHASE 6 — MINION EXPERIENCE

Every Minion should feel like a real employee.

Profile:

Name

Role

Department

Capabilities

Skills

Current Work

Performance

Workload

Memory

History

Include:

Activity timeline

Current assignment

Previous achievements

Learning progress

All from backend.

---

# PHASE 7 — GOAL CREATION EXPERIENCE

Create a magical first interaction.

User enters:

"What should your company accomplish?"

Example:

"Launch a farming marketplace."

Show realtime streaming:

Understanding company...

Reading knowledge...

Building strategy...

Creating objectives...

Generating work units...

Assigning Minions...

Preparing execution...

Never fake progress.

All events come from backend.

---

# PHASE 8 — REALTIME COMPANY ACTIVITY

Create the living activity layer.

Display:

Task events

Minion actions

Decisions

Recommendations

Memory updates

Project changes

Example:

"Operations Minion detected a workflow bottleneck."

"Marketing Minion completed competitor analysis."

"Finance Minion approved budget."

Only backend-generated events.

---

# PHASE 9 — COMPANY INTELLIGENCE

Display AI-generated insights.

Examples:

Company Health

Risk Detection

Performance

Recommendations

Department Analysis

Hiring Suggestions

Frontend only displays.

Backend calculates.

---

# PHASE 10 — POLISH

Improve:

Animations

Transitions

Responsive layouts

Accessibility

Performance

Loading states

Error handling

Animation rule:

Motion should explain state changes.

Never animate without purpose.

---

# TECHNICAL REQUIREMENTS

Use:

* Next.js
* React
* Tailwind CSS
* Component architecture
* Type safety
* Existing API layer
* Existing authentication
* Existing realtime layer

Before creating anything:

Search existing code.

Reuse first.

---

# DEFINITION OF DONE

The frontend is complete when:

✓ No mock data exists

✓ Every screen uses live backend data

✓ Realtime updates work

✓ Onboarding works

✓ Dashboard feels alive

✓ Minions feel like employees

✓ Company structure feels interactive

✓ AI planning feels magical

✓ UI feels enterprise-grade

✓ Application works as one unified product

---

# FINAL TEST

Open the application as a new user.

Ask:

"Do I feel like I am creating and operating a company powered by AI employees?"

If not, improve the experience.
