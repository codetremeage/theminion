# THE MINION — AGENTS MCP

## Purpose

Defines agent (Minion) lifecycle, behavior, state machines, capabilities, and interaction rules to ensure consistency across the entire system.

---

## Agent Lifecycle

```
Created
  ↓
Onboarded (assigned to company)
  ↓
Assigned (receives first work unit)
  ↓
Executing (actively working)
  ↓
Reviewing (deliverable review phase)
  ↓
Learning (memory/capability updates)
  ↓
Promoted (capability level increases)
```

---

## Agent State Machine

### States

| State | Meaning | Behavior |
|-------|---------|----------|
| **idle** | Not assigned work | Available for new assignments |
| **working** | Actively executing task | Cannot accept new assignments |
| **waiting** | Blocked on dependencies | Awaiting dependency completion |
| **blocked** | Cannot proceed | Requires escalation/intervention |
| **reviewing** | Work submitted, awaiting review | Cannot accept new work |
| **escalated** | Issue escalated to supervisor | Waiting for resolution |
| **offline** | Unavailable | System maintenance/configured absence |

### State Transitions

```
idle → working (assignment accepted)
working → reviewing (task completed)
reviewing → idle (review approved)
reviewing → working (revision requested)
working → waiting (dependency detected)
waiting → working (dependency resolved)
working → blocked (blocker detected)
blocked → escalated (escalation triggered)
escalated → idle (escalation resolved)
```

---

## Agent Capabilities

### Core Capability Types

- **Research** - Market research, competitor analysis, data gathering
- **Writing** - Documentation, content creation, reports
- **Analysis** - Data analysis, trend analysis, feasibility studies
- **Coding** - Software development, debugging, architecture
- **Planning** - Project planning, roadmap creation, strategy
- **Finance** - Budgeting, forecasting, financial analysis
- **Operations** - Process optimization, workflow management, logistics
- **Marketing** - Campaign strategy, content marketing, brand management
- **Sales** - Sales strategy, customer acquisition, deal closure
- **Design** - UI/UX design, visual design, brand design
- **HR** - Recruitment, onboarding, culture management
- **Quality** - Testing, quality assurance, code review

### Capability Structure

```json
{
  "id": "uuid",
  "minion_id": "uuid",
  "capability_name": "Research",
  "level": 3,
  "experience_points": 150,
  "confidence": 0.85,
  "last_used": "2026-06-12T10:30:00Z",
  "success_count": 12,
  "failure_count": 2,
  "growth_rate": 0.05
}
```

### Capability Levels

| Level | Description | Example |
|-------|-------------|---------|
| 1 | Beginner | Can perform basic tasks with guidance |
| 2 | Novice | Can perform standard tasks independently |
| 3 | Intermediate | Can handle complex tasks, mentor level 1-2 |
| 4 | Advanced | Expert-level work, can lead initiatives |
| 5 | Master | Can innovate and set standards |

---

## Agent Reputation System

### Reputation Score

Range: 0.0 → 1.0

Updated after every task completion.

### Reputation Formula

```
Reputation = 
  (Quality × 0.40) +
  (Reliability × 0.25) +
  (Collaboration × 0.20) +
  (Growth × 0.15)

Where:
- Quality: Deliverable quality score (0.0-1.0)
- Reliability: On-time completion rate (0.0-1.0)
- Collaboration: Positive feedback from peers (0.0-1.0)
- Growth: Capability improvement (0.0-1.0)
```

### Reputation Impact

| Score | Status | Effect |
|-------|--------|--------|
| 0.0-0.3 | Poor | Low assignment priority |
| 0.3-0.6 | Fair | Standard assignments |
| 0.6-0.8 | Good | Preferred for complex work |
| 0.8-1.0 | Excellent | Priority for critical work |

---

## Agent Authority Levels

### Levels

```
Level 1: Team Member
  - Execute assigned work
  - Communicate with team
  - Request escalation

Level 2: Senior Agent
  - Execute work
  - Review peer work
  - Recommend assignments
  - Escalate to supervisor

Level 3: Manager
  - Execute work
  - Review team work
  - Assign work to team
  - Recommend hiring
  - Report to leadership

Level 4: Director
  - Monitor department
  - Manage team assignments
  - Report to CEO
  - Recommend restructuring

Level 5: Chief Operations Minion
  - Monitor entire company
  - Detect risks/bottlenecks
  - Recommend hiring/restructuring
  - Generate company summaries
  - System-level decisions
```

---

## Agent Communication Rules

### Communication Types

1. **Assignment** - Task delegation
2. **Question** - Request for information/clarification
3. **Request** - Help request from peer
4. **Escalation** - Escalate issue to authority
5. **Review** - Peer review of work
6. **Approval** - Final approval for deliverable
7. **Negotiation** - Capability mismatch discussion

### Communication Protocol

```
1. Sender identifies receiver
2. Determine communication type
3. Include context/metadata
4. Receiver acknowledges receipt
5. Receiver responds or escalates
6. Message stored in sender outbox + receiver inbox
```

### Response SLA

| Type | SLA |
|------|-----|
| Assignment | 5 minutes |
| Question | 10 minutes |
| Request | 15 minutes |
| Escalation | 5 minutes |
| Review | 30 minutes |
| Approval | 20 minutes |

---

## Agent Negotiation Rules

### Scenario: Capability Mismatch

**Situation:** Agent A receives work outside primary capability.

**Options:**
1. **Accept** - Attempt task despite mismatch
2. **Reject** - Decline due to capability gap
3. **Redirect** - Recommend better-suited agent
4. **Escalate** - Ask supervisor for guidance

**Example:**

```
Marketing Agent receives Accounting Task

Response:
"Accounting capability: Level 1 (beginner)
Recommend: Finance Agent (Level 4)
My recommendation: Redirect to Finance Agent
Authority to decide: Manager level"
```

### Negotiation Outcome

- **Approved** - Original or redirected agent takes task
- **Rejected** - Task reassigned by manager
- **Escalated** - Requires Chief Operations Minion decision

---

## Agent Inbox/Outbox

### Inbox Structure

```json
{
  "id": "uuid",
  "minion_id": "uuid",
  "messages": [
    {
      "id": "uuid",
      "sender_id": "uuid",
      "type": "assignment|question|review|escalation",
      "title": "string",
      "content": "string",
      "priority": "low|normal|high|urgent",
      "status": "unread|read|responded",
      "created_at": "timestamp",
      "expires_at": "timestamp"
    }
  ],
  "unread_count": 5
}
```

### Outbox Structure

```json
{
  "id": "uuid",
  "minion_id": "uuid",
  "sent_messages": [
    {
      "id": "uuid",
      "recipient_id": "uuid",
      "type": "string",
      "title": "string",
      "content": "string",
      "status": "sent|delivered|acknowledged",
      "created_at": "timestamp"
    }
  ]
}
```

---

## Agent Performance Tracking

### Metrics

```json
{
  "minion_id": "uuid",
  "total_tasks_completed": 42,
  "total_tasks_failed": 3,
  "success_rate": 0.93,
  "average_completion_time_hours": 2.5,
  "quality_score": 0.88,
  "reliability_score": 0.95,
  "collaboration_score": 0.82,
  "average_reputation": 0.75,
  "last_updated": "timestamp"
}
```

---

## Chief Operations Minion (COM)

### Purpose

System-level agent that monitors company health and provides strategic recommendations.

### Responsibilities

- **Monitor Company** - Track overall metrics
- **Detect Risks** - Identify bottlenecks, failures, issues
- **Detect Bottlenecks** - Find resource constraints
- **Recommend Hiring** - Suggest new minion capabilities needed
- **Recommend Restructuring** - Suggest organizational changes
- **Generate Summaries** - Create company performance reports
- **Escalate Risks** - Alert on critical issues

### COM Features

- Runs continuously in background
- Has access to all company data
- Reports directly to company owner
- Generates daily/weekly summaries
- Proactively identifies problems
- Authority Level: 5

### COM Report Structure

```json
{
  "company_id": "uuid",
  "report_date": "2026-06-12",
  "summary": "string",
  "metrics": {
    "total_minions": 8,
    "idle_minions": 2,
    "completed_tasks": 45,
    "failed_tasks": 2,
    "average_reputation": 0.78
  },
  "risks": [
    {
      "type": "bottleneck|failure|capability_gap|workload_overload",
      "severity": "low|medium|high|critical",
      "description": "string",
      "recommendation": "string"
    }
  ],
  "opportunities": [
    {
      "type": "hiring|restructuring|process_improvement",
      "description": "string"
    }
  ]
}
```

---

## Agent Work Queue

### Work Queue Structure

```json
{
  "minion_id": "uuid",
  "work_units": [
    {
      "work_unit_id": "uuid",
      "title": "string",
      "priority": "low|normal|high|urgent",
      "status": "pending|assigned|executing|reviewing|completed",
      "assigned_at": "timestamp",
      "due_at": "timestamp",
      "position": 1
    }
  ],
  "capacity": 3,
  "current_load": 2,
  "available_slots": 1
}
```

---

## Agent Creation Template

When creating a new Minion:

```json
{
  "name": "string",
  "position": "string",
  "department_id": "uuid",
  "authority_level": 1,
  "primary_capability": "string",
  "secondary_capabilities": ["string"],
  "personality_traits": ["string"],
  "personality_note": "string"
}
```

---

## Agent Statuses to Display

In UI, always show:
- Name
- Position
- Department
- Primary Capability
- Current State (idle/working/reviewing/blocked)
- Current Task (if assigned)
- Reputation Score
- Authority Level
- Unread Messages Count

