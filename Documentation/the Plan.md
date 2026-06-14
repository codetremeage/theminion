🗓️ DAY 1–2
Foundation
Backend

Setup:

NestJS

Prisma

PostgreSQL

Redis

Modules:

Auth

Users

Companies
Brain

Setup:

FastAPI

Project Structure

Health Check Endpoint
Frontend

Setup:

Next.js

Tailwind

shadcn/ui

Zustand
Goal

By end of Day 2:

User can register

User can login

User can create company
🗓️ DAY 3–4
Organization Builder

Backend:

Organizations

Departments

Positions

Frontend:

Organization Tree

Add Department

Add Position

Goal:

User creates company structure

Example:

CEO

Marketing

Finance

Operations
🗓️ DAY 5–6
Minion Creation

Backend:

Minions

Capabilities

Roles

Frontend:

Create Minion

View Minion Card

Assign Position

Goal:

Company has workforce

Example:

Marketing Manager

Research Analyst

Finance Officer
🗓️ DAY 7–8
Planning Engine

Brain:

Goal
↓
Objectives
↓
Work Units

Example:

Launch Product

Produces:

Research Market

Create Strategy

Prepare Campaign

Launch

Frontend:

Goal Form

Planning View

Goal:

Judge sees AI generating work.

🗓️ DAY 9–10
Assignment Engine

Brain:

Work Unit
↓
Best Minion

Uses:

Capabilities

Availability

Department

Reputation

Frontend:

Assignment Dashboard

Goal:

Judge sees AI choosing employees.

🗓️ DAY 11
Communication System

Backend:

Messages

Inbox

Outbox

Frontend:

Communications Center

Goal:

Minions appear to collaborate.

🗓️ DAY 12
Execution Engine

Brain:

Task
↓
Qwen
↓
Deliverable

Frontend:

Execution Timeline

Goal:

Judge sees actual work produced.

🗓️ DAY 13
Memory Engine

Brain:

Store Task Outcome

Store Decision

Store Conversation

Frontend:

Memory Dashboard

Goal:

Judge sees learning.

🗓️ DAY 14
Chief Operations Minion

System Agent

Responsibilities:

Company Summary

Risk Detection

Workload Analysis

Recommendations

Goal:

Judge sees company intelligence.

🐛 DAYS 15–20
Debug & Polish
Day 15

Fix:

Authentication
Permissions
Day 16

Fix:

Planning Engine
Assignment Engine
Day 17

Fix:

Memory Engine
Day 18

Realtime:

Socket.IO

Activity Feed
Day 19

Demo Optimization

Remove:

Unused Screens

Unused Features
Day 20

Final Rehearsal

Run demo 20 times.

🎯 FIRST BUILD TARGET

Do not start with Minions.

Do not start with AI.

Do not start with Memory.

Start with this:

User
↓
Company
↓
Organization

Because everything else depends on it.

Week 1 Deliverable

By the end of Day 7 you should be able to:

Login

Create Company

Create Organization

Create Minions

Create Goal

Generate Work Units

If you achieve that, you are ahead of most hackathon teams.

Week 2 Deliverable

By the end of Day 14:

AI assigns work

AI executes work

AI communicates

AI remembers

AI learns

That is the moment The Minion becomes a true Agent Society instead of a project management app.

My recommendation: today, create the monorepo, PostgreSQL schema, NestJS app, FastAPI app, and Next.js app. Don't write any AI logic until Company → Organization → Minion creation works end-to-end. That foundation will make every later feature much faster to build.