# THE MINION
## Autonomous Company Operating System (ACOS)

Version: 1.0
Track: Agent Society
Secondary Tracks: MemoryAgent, Autopilot Agent

---

# PROJECT SUMMARY

The Minion is an Autonomous Company Operating System that allows users to create real or simulated companies and hire AI employees ("Minions") to perform business operations.

Each Minion operates as an independent agent with:

- Identity
- Memory
- Capabilities
- Knowledge
- Work Queue
- Inbox
- Outbox
- Reputation
- Learning History

Minions collaborate, negotiate, execute work, review deliverables, and continuously improve over time.

---

# CORE VALUE PROPOSITION

Traditional AI:
User → AI → Response

The Minion:
User → Company → Agent Society → Execution → Learning

The system simulates a complete workforce rather than a single assistant.

---

# TARGET USERS

- Entrepreneurs
- Startup founders
- SMEs
- Consultants
- Agency owners
- Operations teams
- Business students
- Future enterprise customers

---

# HACKATHON OBJECTIVE

Demonstrate a multi-agent workforce capable of:

1. Understanding business goals
2. Breaking goals into work
3. Assigning specialized agents
4. Executing work
5. Collaborating internally
6. Learning from outcomes

---

# SYSTEM ARCHITECTURE

Frontend
- Next.js
- TypeScript
- Tailwind
- shadcn/ui

Backend
- NestJS
- Prisma
- PostgreSQL
- Redis

AI Brain
- FastAPI
- Python

LLM
- Qwen Cloud

Realtime
- Socket.IO

---

# AGENT SOCIETY MODEL

Every Minion contains:

- Profile
- Position
- Department
- Capabilities
- Knowledge
- Memory
- Inbox
- Outbox
- Work Queue
- Reputation
- Learning History
- AI Profile

---

# AGENT TYPES

System Agents

- Chief Operations Minion

Business Agents

- CEO Minion
- Operations Minion
- Finance Minion
- Marketing Minion
- HR Minion
- Research Minion
- Product Minion
- Sales Minion

Custom Agents

User-defined roles.

---

# CORE ALGORITHM

Intent
↓
Planning
↓
Objective Creation
↓
Work Unit Generation
↓
Agent Discovery
↓
Agent Assignment
↓
Execution
↓
Review
↓
Decision Logging
↓
Memory Update
↓
Learning
↓
Capability Growth

---

# PLANNING ENGINE

Input:
Business Goal

Output:
Projects
Objectives
Work Units

Example:

Goal:
Launch Product

Output:

- Market Research
- Competitor Analysis
- Marketing Strategy
- Content Creation
- Product Launch

---

# ASSIGNMENT ENGINE

Assignment Formula:

Score =
40% Capability Match
20% Knowledge Match
20% Availability
10% Reliability
10% Performance

Highest score receives assignment.

---

# EXECUTION ENGINE

Inputs:

- Work Unit
- Knowledge
- Memory
- Company Rules
- Context

Process:

Analyze
Plan
Execute
Generate Deliverable

Outputs:

- Deliverable
- Confidence Score
- Metadata

---

# NEGOTIATION ENGINE

Agents may:

- Accept
- Reject
- Redirect
- Escalate

Example:

Marketing Agent receives Accounting Task

Response:

Capability mismatch.
Recommend Finance Agent.

---

# MEMORY ENGINE

Memory Types:

- Experience
- Success
- Failure
- Observation
- Conversation
- Decision
- Knowledge

Memory Retrieval:

Task
↓
Similar Work
↓
Past Decisions
↓
Past Conversations
↓
Relevant Knowledge
↓
Execution Context

---

# LEARNING ENGINE

Triggers:

- Task Completion
- Task Failure
- Review Feedback
- Decision Outcome

Updates:

- Memory
- Reputation
- Capability Levels
- Knowledge

---

# COMPANY BUILDER

User Creates:

- Company
- Industry
- Description

Options:

- Use Playbook
- Custom Structure
- Hybrid Structure

---

# ORGANIZATION BUILDER

User can create:

- Divisions
- Departments
- Teams
- Positions

No fixed hierarchy required.

---

# MINION CREATOR

User Defines:

- Name
- Position
- Department
- Capabilities
- Authority
- Personality

System Generates:

- AI Profile
- Work Queue
- Memory Space

---

# MVP FEATURES

Must Have

- Authentication
- Company Creation
- Organization Builder
- Minion Creation
- Goal Creation
- Planning Engine
- Assignment Engine
- Agent Communication
- Execution Engine
- Memory Engine
- Realtime Dashboard

Nice To Have

- Negotiation
- Reputation
- Learning Visualization
- Company Simulation

Not Required

- Billing
- Marketplace
- External Integrations
- Multi-Tenant SaaS Features

---

# DATABASE MODULES

Identity

- users
- companies
- company_members

Organization

- org_nodes
- positions

Agents

- minions
- capabilities
- minion_capabilities
- minion_reputation

Memory

- memory_objects
- memory_links

Execution

- projects
- objectives
- work_units
- deliverables
- reviews

Communication

- conversations
- messages
- minion_inboxes
- minion_outboxes

AI

- ai_models
- ai_executions

System

- events
- notifications
- system_jobs

---

# API CONTRACTS

POST /plan

Input:
Goal

Output:
Objectives + Work Units

---

POST /assign

Input:
Work Unit

Output:
Assigned Minion

---

POST /execute

Input:
Work Unit

Output:
Deliverable

---

POST /learn

Input:
Outcome

Output:
Updated Agent State

---

# SUCCESS CRITERIA

Judge creates company
↓
Creates goal
↓
AI generates work
↓
AI assigns agents
↓
Agents communicate
↓
Agents execute work
↓
Memory updates
↓
Dashboard shows progress

Result:

A believable autonomous workforce.

---

# PROJECT MANTRA

"Don't build a chatbot.

Build a company."