# THE MINION — EVENTS MCP

## Purpose

Centralized event system that tracks all significant activities. Events trigger state changes, notifications, and learning.

---

## Event System Overview

All events are:
- **Immutable** - Once created, cannot change
- **Timestamped** - Precise event time recorded
- **Sourced** - Track what/who triggered event
- **Published** - Broadcast to subscribers
- **Persisted** - Stored for audit trail
- **Real-time** - Delivered via Socket.IO

---

## Core Event Types

### Identity Events

#### COMPANY_CREATED
```json
{
  "event_type": "COMPANY_CREATED",
  "timestamp": "2026-06-12T10:30:00Z",
  "company_id": "uuid",
  "owner_id": "uuid",
  "company_name": "TechCorp",
  "industry": "Software"
}
```

#### USER_REGISTERED
```json
{
  "event_type": "USER_REGISTERED",
  "timestamp": "2026-06-12T10:00:00Z",
  "user_id": "uuid",
  "email": "user@example.com"
}
```

---

### Organization Events

#### DEPARTMENT_CREATED
```json
{
  "event_type": "DEPARTMENT_CREATED",
  "timestamp": "2026-06-12T10:35:00Z",
  "company_id": "uuid",
  "department_id": "uuid",
  "department_name": "Engineering",
  "parent_id": "uuid"
}
```

#### POSITION_CREATED
```json
{
  "event_type": "POSITION_CREATED",
  "timestamp": "2026-06-12T10:40:00Z",
  "company_id": "uuid",
  "position_id": "uuid",
  "position_name": "Senior Engineer",
  "department_id": "uuid"
}
```

#### ORG_STRUCTURE_UPDATED
```json
{
  "event_type": "ORG_STRUCTURE_UPDATED",
  "timestamp": "2026-06-12T11:00:00Z",
  "company_id": "uuid",
  "changes": "string"
}
```

---

### Agent Events

#### MINION_CREATED
```json
{
  "event_type": "MINION_CREATED",
  "timestamp": "2026-06-12T11:15:00Z",
  "company_id": "uuid",
  "minion_id": "uuid",
  "minion_name": "Alex",
  "position": "Senior Engineer",
  "department_id": "uuid",
  "primary_capability": "Coding"
}
```

#### MINION_CAPABILITY_ADDED
```json
{
  "event_type": "MINION_CAPABILITY_ADDED",
  "timestamp": "2026-06-12T11:20:00Z",
  "minion_id": "uuid",
  "capability": "Architecture",
  "level": 2
}
```

#### MINION_ASSIGNED_POSITION
```json
{
  "event_type": "MINION_ASSIGNED_POSITION",
  "timestamp": "2026-06-12T11:25:00Z",
  "minion_id": "uuid",
  "position_id": "uuid",
  "position_name": "Lead Engineer"
}
```

#### MINION_STATUS_CHANGED
```json
{
  "event_type": "MINION_STATUS_CHANGED",
  "timestamp": "2026-06-12T12:00:00Z",
  "minion_id": "uuid",
  "old_status": "idle",
  "new_status": "working"
}
```

---

### Goal/Project Events

#### GOAL_CREATED
```json
{
  "event_type": "GOAL_CREATED",
  "timestamp": "2026-06-12T12:30:00Z",
  "company_id": "uuid",
  "goal_id": "uuid",
  "goal_title": "Launch New Product",
  "priority": "high"
}
```

#### OBJECTIVE_CREATED
```json
{
  "event_type": "OBJECTIVE_CREATED",
  "timestamp": "2026-06-12T12:35:00Z",
  "goal_id": "uuid",
  "objective_id": "uuid",
  "objective_title": "Market Research",
  "sequence": 1
}
```

#### PROJECT_CREATED
```json
{
  "event_type": "PROJECT_CREATED",
  "timestamp": "2026-06-12T12:40:00Z",
  "company_id": "uuid",
  "project_id": "uuid",
  "project_name": "Product Launch Q3",
  "goal_id": "uuid"
}
```

---

### Work Unit Events

#### WORK_UNIT_CREATED
```json
{
  "event_type": "WORK_UNIT_CREATED",
  "timestamp": "2026-06-12T12:45:00Z",
  "company_id": "uuid",
  "work_unit_id": "uuid",
  "title": "Analyze Competitor Landscape",
  "priority": "high",
  "objective_id": "uuid"
}
```

#### WORK_UNIT_ASSIGNED
```json
{
  "event_type": "WORK_UNIT_ASSIGNED",
  "timestamp": "2026-06-12T13:00:00Z",
  "work_unit_id": "uuid",
  "minion_id": "uuid",
  "assignment_score": 0.89,
  "status": "assigned"
}
```

#### WORK_UNIT_STARTED
```json
{
  "event_type": "WORK_UNIT_STARTED",
  "timestamp": "2026-06-12T13:15:00Z",
  "work_unit_id": "uuid",
  "minion_id": "uuid",
  "status": "executing"
}
```

#### WORK_UNIT_COMPLETED
```json
{
  "event_type": "WORK_UNIT_COMPLETED",
  "timestamp": "2026-06-12T15:30:00Z",
  "work_unit_id": "uuid",
  "minion_id": "uuid",
  "deliverable_id": "uuid",
  "execution_time_hours": 2.25,
  "status": "completed"
}
```

#### WORK_UNIT_FAILED
```json
{
  "event_type": "WORK_UNIT_FAILED",
  "timestamp": "2026-06-12T15:45:00Z",
  "work_unit_id": "uuid",
  "minion_id": "uuid",
  "reason": "string",
  "status": "failed"
}
```

---

### Review Events

#### REVIEW_STARTED
```json
{
  "event_type": "REVIEW_STARTED",
  "timestamp": "2026-06-12T15:35:00Z",
  "work_unit_id": "uuid",
  "deliverable_id": "uuid",
  "status": "reviewing"
}
```

#### REVIEW_COMPLETED
```json
{
  "event_type": "REVIEW_COMPLETED",
  "timestamp": "2026-06-12T16:00:00Z",
  "work_unit_id": "uuid",
  "deliverable_id": "uuid",
  "review_status": "approved|rejected|revision_requested",
  "reviewer_id": "uuid",
  "score": 0.92,
  "feedback": "string"
}
```

---

### Communication Events

#### MESSAGE_SENT
```json
{
  "event_type": "MESSAGE_SENT",
  "timestamp": "2026-06-12T13:30:00Z",
  "message_id": "uuid",
  "sender_id": "uuid",
  "recipient_id": "uuid",
  "message_type": "assignment|question|review|escalation",
  "subject": "string"
}
```

#### MESSAGE_RECEIVED
```json
{
  "event_type": "MESSAGE_RECEIVED",
  "timestamp": "2026-06-12T13:31:00Z",
  "message_id": "uuid",
  "recipient_id": "uuid",
  "status": "received"
}
```

#### MESSAGE_RESPONDED
```json
{
  "event_type": "MESSAGE_RESPONDED",
  "timestamp": "2026-06-12T13:45:00Z",
  "original_message_id": "uuid",
  "response_message_id": "uuid",
  "responder_id": "uuid"
}
```

---

### Memory Events

#### MEMORY_CREATED
```json
{
  "event_type": "MEMORY_CREATED",
  "timestamp": "2026-06-12T16:05:00Z",
  "minion_id": "uuid",
  "memory_id": "uuid",
  "memory_type": "experience|success|failure|decision|observation|conversation",
  "title": "Completed Market Research Successfully",
  "importance": 0.85,
  "source_work_unit_id": "uuid"
}
```

#### MEMORY_RETRIEVED
```json
{
  "event_type": "MEMORY_RETRIEVED",
  "timestamp": "2026-06-12T13:10:00Z",
  "minion_id": "uuid",
  "memory_id": "uuid",
  "context": "string"
}
```

---

### Learning Events

#### CAPABILITY_UPDATED
```json
{
  "event_type": "CAPABILITY_UPDATED",
  "timestamp": "2026-06-12T16:10:00Z",
  "minion_id": "uuid",
  "capability": "Research",
  "level_before": 2,
  "level_after": 3,
  "xp_gained": 50
}
```

#### REPUTATION_UPDATED
```json
{
  "event_type": "REPUTATION_UPDATED",
  "timestamp": "2026-06-12T16:15:00Z",
  "minion_id": "uuid",
  "old_reputation": 0.75,
  "new_reputation": 0.80,
  "change_reason": "Task completed successfully"
}
```

---

### Collaboration Events

#### NEGOTIATION_STARTED
```json
{
  "event_type": "NEGOTIATION_STARTED",
  "timestamp": "2026-06-12T13:05:00Z",
  "negotiation_id": "uuid",
  "work_unit_id": "uuid",
  "minion_id": "uuid",
  "negotiation_type": "capability_mismatch"
}
```

#### NEGOTIATION_RESOLVED
```json
{
  "event_type": "NEGOTIATION_RESOLVED",
  "timestamp": "2026-06-12T13:08:00Z",
  "negotiation_id": "uuid",
  "decision": "accept|redirect|escalate",
  "final_minion_id": "uuid"
}
```

---

### System Events

#### SYSTEM_HEALTH_CHECK
```json
{
  "event_type": "SYSTEM_HEALTH_CHECK",
  "timestamp": "2026-06-12T14:00:00Z",
  "status": "healthy|degraded|error",
  "services": {
    "backend": "ok",
    "brain": "ok",
    "database": "ok"
  }
}
```

#### CHIEF_OPERATIONS_REPORT_GENERATED
```json
{
  "event_type": "CHIEF_OPERATIONS_REPORT_GENERATED",
  "timestamp": "2026-06-12T17:00:00Z",
  "company_id": "uuid",
  "report_id": "uuid",
  "report_type": "daily|weekly",
  "risks_detected": 2
}
```

---

## Event Consumers

### Backend API

Listens for events to update database state.

### Frontend (Socket.IO)

Broadcasts to clients for real-time updates.

### Memory Engine

Stores events for memory creation.

### Learning Engine

Uses events to update reputation and capabilities.

### Chief Operations Minion

Analyzes events to detect risks and bottlenecks.

### Audit System

Logs all events for compliance.

---

## Event Flow Example

**Scenario: Complete a task**

```
1. WORK_UNIT_STARTED
   ↓
2. [Brain executes task]
   ↓
3. WORK_UNIT_COMPLETED
   ↓
4. REVIEW_STARTED
   ↓
5. REVIEW_COMPLETED (approved)
   ↓
6. MEMORY_CREATED
   ↓
7. CAPABILITY_UPDATED
   ↓
8. REPUTATION_UPDATED
   ↓
9. Frontend receives all events via Socket.IO
   ↓
10. Dashboard updates in real-time
```

---

## Event Persistence

**Storage:**
- PostgreSQL for event log
- Redis for recent events (cache)
- Elasticsearch for full-text search (optional)

**Retention:**
- Keep all events (never delete)
- Archive old events to cold storage

---

## Event Broadcasting

**Via Socket.IO:**

```javascript
socket.emit('event', {
  event_type: 'WORK_UNIT_COMPLETED',
  work_unit_id: 'uuid',
  minion_id: 'uuid',
  ...
})
```

**Rooms:**
- `company:{company_id}` - All company events
- `minion:{minion_id}` - Agent-specific events
- `project:{project_id}` - Project-specific events

