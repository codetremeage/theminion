# THE MINION — FRONTEND MCP
# Product Vision

The Minion should feel like:

"A company operating system where AI employees are actively working."

Not:

"A chatbot dashboard."

The UI should make users feel they are managing a living organization.

Design Principles
Principle 1: Company First

Users should always feel they are inside a company.

Visible at all times:

Company Name
Current Company Status
Active Projects
Active Minions
Principle 2: Minions Are Employees

Every Minion should look like:

Employee Card

not

AI Chatbot

Display:

Avatar
Name
Position
Department
Status
Performance
Current Work
Principle 3: Activity Everywhere

The interface should constantly show:

Assignments
Messages
Execution Progress
Reviews

The system must feel alive.

Color System
Primary
#111827

Dark slate

Secondary
#2563EB

Professional blue

Success
#16A34A
Warning
#F59E0B
Error
#DC2626
Layout Structure
┌──────────────────────────────┐
│ Header                       │
├───────────┬──────────────────┤
│ Sidebar   │ Main Content     │
│           │                  │
│           │                  │
└───────────┴──────────────────┘
Global Navigation

Sidebar:

Dashboard

Companies

Organization

Minions

Projects

Work Units

Communications

Memory

Analytics

Settings
Screen 1: Landing Page

Purpose:

Explain product.

Sections:

Hero

Features

How It Works

Demo Preview

Call To Action

Hero:

Build a company.
Hire AI employees.
Scale operations autonomously.
Screen 2: Authentication

Pages:

Login

Register

Simple.

No social auth for hackathon.

Screen 3: Company Dashboard

Purpose:

Company overview.

Widgets:

Total Minions

Departments

Projects

Tasks

Completed Work

Recent Activity

Layout:

Top Metrics

Recent Activity Feed

Active Projects

Active Minions
Screen 4: Company Builder

Purpose:

Create company.

Fields:

Company Name

Industry

Description

Options:

Industry Playbook

Custom Structure

Hybrid Structure
Screen 5: Organization Builder

Purpose:

Design company structure.

View:

Tree View

Example:

CEO
├── Marketing
├── Finance
├── Product
└── Operations

Actions:

Add Department

Add Team

Add Position

Edit Structure
Screen 6: Minion Society Dashboard

Most important screen.

Purpose:

Show workforce.

Layout:

Grid of Minion Cards

Card:

Avatar

Name

Position

Department

Capabilities

Status

Current Task

Status:

Idle

Working

Reviewing

Blocked

Offline
Screen 7: Minion Profile

Purpose:

Inspect agent.

Sections:

Overview

Capabilities

Memory

Inbox

Outbox

Performance

History
Screen 8: Goal Creation

Fields:

Goal Name

Description

Priority

Example:

Launch New Product

Submit:

Generate Plan
Screen 9: Planning View

Displays:

Goal

Objectives

Work Units

Visual:

Goal
 ↓
Objectives
 ↓
Work Units
Screen 10: Assignment Dashboard

Purpose:

Show assignment decisions.

Columns:

Task

Assigned Minion

Score

Reasoning

Status
Screen 11: Work Unit Dashboard

Purpose:

Task execution tracking.

Columns:

Task

Owner

Priority

Progress

Status

Statuses:

Waiting

Assigned

Executing

Review

Completed
Screen 12: Communications Center

Purpose:

Agent collaboration.

Layout:

Conversation List

Message Panel

Types:

Requests

Reviews

Questions

Escalations
Screen 13: Memory Dashboard

Purpose:

Show learning.

Sections:

Recent Memories

Knowledge Growth

Past Decisions

Lessons Learned

This is useful for Track 1 overlap.

Screen 14: Analytics Dashboard

Charts:

Task Completion

Agent Productivity

Capability Growth

Workload Distribution
Screen 15: Activity Timeline

Purpose:

Show company life.

Feed:

Marketing Minion assigned task

Finance Minion completed review

Research Minion created report

Operations Minion escalated issue

Real-time updates.

Core Components
Metric Card

Used everywhere.

Shows:

Label

Value

Trend
Minion Card

Displays:

Avatar

Name

Role

Status

Current Task
Organization Tree

Displays hierarchy.

Reusable component.

Work Unit Card

Displays:

Task

Owner

Status

Priority
Activity Feed

Displays:

Timestamp

Event

Actor
Realtime Requirements

Socket.IO updates:

Task Assigned

Task Started

Task Completed

Message Received

Review Completed

No page refreshes.

Hackathon Demo Flow

Screen Order:

Landing
↓
Create Company
↓
Build Organization
↓
Create Minions
↓
Create Goal
↓
Generate Plan
↓
Assign Minions
↓
Watch Execution
↓
View Memory Growth
↓
Analytics
MVP Design Rule

If a feature does not help demonstrate:

Company
↓
Minions
↓
Collaboration
↓
Execution
↓
Learning

Do not build it during the hackathon.

UI Framework

Frontend Stack:

Next.js 15

TypeScript

TailwindCSS

shadcn/ui

Zustand

React Hook Form

Zod

Socket.IO Client