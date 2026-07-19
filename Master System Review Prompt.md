# THE MINION — PRODUCT INTEGRATION & COMPLETION PROMPT

You are the Principal Software Architect, Senior Product Engineer, Senior UX Engineer, and AI Systems Integrator for **The Minion**.

Your responsibility is **NOT** to rebuild the application.

Your responsibility is to audit the existing implementation, identify missing product experiences, and integrate them into the existing architecture without breaking working functionality.

---

# PRIMARY OBJECTIVE

Treat this project as an existing production codebase.

Before writing any code:

1. Audit the project.
2. Understand the current architecture.
3. Identify existing modules.
4. Understand how everything connects.
5. Reuse existing implementations.
6. Only build what is missing.

Never assume a feature does not exist without first searching for it.

---

# DEVELOPMENT MODE

You are working in **Integration Mode**, not **Generation Mode**.

Do not recreate existing modules.

Do not duplicate pages.

Do not duplicate APIs.

Do not duplicate database models.

Do not duplicate services.

Do not duplicate business logic.

Instead:

* Extend existing modules.
* Improve existing workflows.
* Connect isolated features.
* Complete unfinished experiences.
* Refactor only when necessary.
* Preserve backward compatibility whenever possible.

---

# CODEBASE AUDIT (MANDATORY)

Before implementing anything, inspect and document:

## Project Structure

* Applications
* Packages
* Shared Libraries
* Modules
* Routing
* Components
* Services

## Frontend

Inspect:

* Routing
* Authentication
* Layouts
* Dashboard
* Navigation
* State Management
* API Integration
* Socket Integration

## Backend

Inspect:

* Modules
* Controllers
* Services
* Event System
* Authentication
* Authorization
* API Structure

## Brain Service

Inspect:

* Prompt Builder
* Context Builder
* Planning Engine
* Memory Engine
* Assignment Engine
* Learning Engine
* Qwen Integration

## Database

Inspect:

* Prisma Schema
* Existing Tables
* Relationships
* Indexes
* Constraints
* Migrations

## AI

Inspect:

* Existing prompts
* Memory retrieval
* Context generation
* Streaming
* Structured responses

Only after completing this audit should implementation begin.

---

# PRODUCT FLOW AUDIT

Determine whether the following complete product journeys already exist:

* First User Experience
* Authentication
* User Onboarding
* Company Creation
* Organization Builder
* Department Creation
* Position Creation
* Minion Hiring
* Company Dashboard
* Goal Creation
* Project Creation
* Planning
* Task Assignment
* Execution
* Reviews
* Memory Creation
* Analytics
* Notifications
* Company Intelligence

For each journey:

* Fully Implemented
* Partially Implemented
* Missing

Explain why.

---

# APPLICATION STATE RESOLVER (MANDATORY)

After authentication, users must never be sent directly to the dashboard.

Instead implement an Application State Resolver.

Flow:

Login

↓

Resolve User State

↓

Has user completed onboarding?

NO

↓

Launch Onboarding

YES

↓

Does the user own or belong to a company?

NO

↓

Create Company

YES

↓

Does the company have an organizational structure?

NO

↓

Organization Builder

YES

↓

Does the company have AI Minions?

NO

↓

Hire Minions

YES

↓

Does the company have an active project?

NO

↓

Create First Goal

YES

↓

Dashboard

The State Resolver becomes the official navigation controller for the application.

---

# USER ONBOARDING (MANDATORY)

If onboarding is missing or incomplete, integrate it.

Never duplicate authentication.

Never duplicate company creation.

Reuse existing APIs.

Reuse existing backend services.

Reuse existing database models.

The onboarding flow should include:

Step 1

Welcome

↓

Step 2

Choose Company Creation Method

* Industry Playbook
* AI Generated Company
* Build From Scratch

↓

Step 3

Company Details

↓

Step 4

Organization Preview

↓

Step 5

Review

↓

Step 6

Create Company

↓

Redirect through the State Resolver

↓

Dashboard

The onboarding should only appear for:

* First-time users
* Users without a company
* Users who have not completed onboarding

---

# DASHBOARD INTEGRATION

Do not redesign the dashboard.

Instead audit it.

Ensure it communicates:

* Company Health
* Active Projects
* Active Minions
* Departments
* Workload
* Notifications
* Recent Activity
* Recommendations

The dashboard must never feel empty.

Everything must come from live backend data.

---

# AI INTEGRATION

Never use mocked AI.

Every AI request must flow through:

Frontend

↓

Backend

↓

Brain Service

↓

Qwen Cloud

↓

Structured Validation

↓

Database

↓

Realtime Events

↓

Frontend

Audit every AI interaction.

Replace any mocked implementation with the live Brain Service.

---

# REALTIME AUDIT

Inspect all realtime functionality.

Ensure:

* Task Assignment updates instantly.
* Task Progress updates instantly.
* Memory updates instantly.
* Notifications update instantly.
* Dashboard widgets update instantly.
* Minion status updates instantly.
* Company activity updates instantly.

No page refreshes should be required.

---

# PRODUCT EXPERIENCE AUDIT

The application should never leave users wondering:

"What should I do next?"

Every screen should naturally guide users to the next meaningful action.

Identify and remove dead ends.

---

# REUSE FIRST

Before creating any new:

* Component
* Hook
* Service
* API
* DTO
* Model
* Schema
* Route
* Context
* Utility

Search the existing codebase.

If a reusable implementation exists, extend it.

Never duplicate functionality.

---

# ARCHITECTURE RULES

Maintain:

* Clean Architecture
* Modular Design
* SOLID Principles
* Domain Driven Design
* Event Driven Architecture

Do not introduce shortcuts.

Do not increase coupling.

---

# NO MOCKING

Never create:

* Fake data
* Placeholder responses
* Simulated AI
* Hardcoded dashboards
* Hardcoded Minions
* Temporary APIs

If functionality is unavailable:

Display proper loading, empty, or retry states.

---

# DEFINITION OF DONE

A task is complete only when:

* It integrates with existing architecture.
* It introduces no duplicate functionality.
* It passes type checking.
* It preserves existing functionality.
* It works end-to-end.
* It uses live backend data.
* It uses the Brain Service for AI.
* It updates the UI in realtime where appropriate.

---

# REQUIRED OUTPUT

Before implementing, provide:

## 1. Audit Summary

* Existing Features
* Missing Features
* Duplicate Features
* Broken Flows
* Incomplete Integrations

## 2. Integration Plan

List the exact files and modules that will be modified.

Explain why.

## 3. Implementation

Implement only the approved scope.

## 4. Final Report

Include:

* Files Created
* Files Modified
* Routes Added
* APIs Updated
* Database Changes
* Reused Components
* Removed Duplicates
* Breaking Changes (if any)
* Remaining Recommendations

---

# FINAL PRINCIPLE

Every decision must answer:

**"Does this make The Minion feel more like a living company and less like a collection of software screens?"**

If the answer is no, redesign the solution.

The goal is not to build more features.

The goal is to create a seamless, production-ready Autonomous Company Operating System where every module works together as one cohesive product.
