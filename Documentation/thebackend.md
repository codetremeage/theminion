# THE MINION — BACKEND MCP

## Purpose

The Backend is the Company Operating System. It is responsible for:

- Data Management
- Authentication
- Authorization
- Company State
- Organization State
- Project State
- Event Logging
- Realtime Communication
- API Gateway

The backend NEVER performs AI reasoning. AI reasoning belongs to the Brain Service.

## Architecture

```
Frontend
  ↓
NestJS API
  ↓
PostgreSQL
  ↓
Redis
  ↓
Python Brain Service
```

## Core Modules

### Auth Module

**Responsibilities:**
- Register
- Login
- JWT
- Refresh Token
- Role Access

**Entities:**
- users
- user_sessions

### Companies Module

**Responsibilities:**
- Create Company
- Update Company
- Delete Company
- Get Company

**Entities:**
- companies
- company_members

### Organization Module

**Responsibilities:**
- Departments
- Teams
- Positions
- Reporting Structure

**Entities:**
- org_nodes
- positions
- reporting_edges

### Minions Module

**Responsibilities:**
- Create Minion
- Update Minion
- Assign Role
- Assign Department

**Entities:**
- minions
- minion_capabilities

### Projects Module

**Responsibilities:**
- Projects
- Objectives
- Goals

**Entities:**
- projects
- objectives

### Work Unit Module

# Responsibilities:

- Create Work Units
Store Work Units
Track Status
Track Ownership

Entities:

work_units
deliverables
Communications Module

Responsibilities:

Messages
Inbox
Outbox
Conversations

Entities:

messages
conversations
minion_inboxes
minion_outboxes
Events Module

Responsibilities:

System Activity
Realtime Events
Audit Trail

Entities:

events
audit_logs
Reviews Module

Responsibilities:

Approve
Reject
Request Revision

Entities:

reviews
API Gateway

The backend exposes APIs for:

Frontend
Brain Service
External Integrations
Brain Service Endpoints
Planning
POST /brain/plan

Input:

{
  "goal": ""
}

Output:

{
  "objectives": [],
  "work_units": []
}
Assignment
POST /brain/assign

Input:

{
  "work_unit_id": ""
}

Output:

{
  "assigned_minion_id": "",
  "score": 0.95
}
Execute
POST /brain/execute
Learn
POST /brain/learn
Event Types
COMPANY_CREATED

MINION_CREATED

GOAL_CREATED

OBJECTIVE_CREATED

WORK_UNIT_CREATED

WORK_ASSIGNED

WORK_STARTED

WORK_COMPLETED

REVIEW_COMPLETED

MEMORY_CREATED

CAPABILITY_UPDATED
Work Unit Lifecycle
Created
↓
Assigned
↓
Executing
↓
Review
↓
Completed
Realtime Events
task_assigned

task_started

task_completed

message_received

review_completed

Socket.IO broadcasts all events.

Backend Rules
Rule 1

Never store prompts in frontend.

Rule 2

All AI requests pass through Brain Service.

Rule 3

Backend owns company state.

Rule 4

Backend owns audit trail.

Rule 5

Backend owns permissions.