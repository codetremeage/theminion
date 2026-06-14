# THE MINION — BRAIN MCP

## Purpose

Blueprint for the FastAPI Brain Service that handles all AI reasoning, planning, assignment, execution, and learning.

---

## Brain Service Architecture

```
FastAPI Server
  ↓
Qwen Cloud API Integration
  ↓
Planning Engine
Assignment Engine
Execution Engine
Learning Engine
Negotiation Engine
Collaboration Engine
Context Builder
  ↓
Memory Retrieval System
  ↓
Response to Backend
```

---

## Planning Engine

### Purpose

Transform a business goal into actionable work units.

### Input

```json
{
  "goal_id": "uuid",
  "goal_title": "Launch New Product",
  "goal_description": "string",
  "company_id": "uuid",
  "context": "string"
}
```

### Process

```
1. Receive goal
2. Retrieve company context (structure, minions, past work)
3. Call Planner Prompt to Qwen
4. Parse response for objectives
5. Break objectives into work units
6. Assign priority to each work unit
7. Return structured response
```

### Output

```json
{
  "goal_id": "uuid",
  "objectives": [
    {
      "id": "uuid",
      "title": "Research Market",
      "description": "string",
      "priority": "high",
      "sequence": 1
    }
  ],
  "work_units": [
    {
      "id": "uuid",
      "title": "Analyze Competitor Landscape",
      "description": "string",
      "objective_id": "uuid",
      "priority": "high",
      "estimated_hours": 4,
      "required_capabilities": ["Research", "Analysis"],
      "sequence": 1
    }
  ]
}
```

### Planner Prompt Template

```
You are a planning agent for a company called {COMPANY_NAME}.

Company Structure:
{COMPANY_ORG_CHART}

Available Minions:
{MINION_LIST}

Goal: {GOAL_TITLE}
Description: {GOAL_DESCRIPTION}

Create a detailed plan with:
1. Objectives (major milestones)
2. Work units (specific tasks)
3. Priority for each item
4. Estimated hours
5. Required capabilities

Format as JSON.
```

---

## Assignment Engine

### Purpose

Match work units to the best-suited agent.

### Input

```json
{
  "work_unit_id": "uuid",
  "work_unit_title": "string",
  "required_capabilities": ["Research", "Analysis"],
  "company_id": "uuid",
  "minions": [
    {
      "id": "uuid",
      "name": "string",
      "capabilities": ["Research", "Analysis"],
      "capability_levels": {"Research": 3, "Analysis": 2},
      "reputation": 0.85,
      "availability": 1,
      "current_load": 1,
      "capacity": 3
    }
  ]
}
```

### Assignment Formula

```
Score = 
  (Capability Match × 0.40) +
  (Knowledge Match × 0.20) +
  (Availability × 0.20) +
  (Reliability × 0.10) +
  (Performance × 0.10)

Where:
- Capability Match: Do they have required skills? (0.0-1.0)
- Knowledge Match: Memory of similar work? (0.0-1.0)
- Availability: Slots available in queue? (0.0-1.0)
- Reliability: On-time completion rate (0.0-1.0)
- Performance: Reputation score (0.0-1.0)
```

### Output

```json
{
  "work_unit_id": "uuid",
  "assigned_minion_id": "uuid",
  "score": 0.89,
  "score_breakdown": {
    "capability_match": 1.0,
    "knowledge_match": 0.75,
    "availability": 0.95,
    "reliability": 0.90,
    "performance": 0.85
  },
  "reasoning": "string"
}
```

---

## Execution Engine

### Purpose

Execute work units using AI and produce deliverables.

### Input

```json
{
  "work_unit_id": "uuid",
  "title": "string",
  "description": "string",
  "assigned_minion_id": "uuid",
  "company_id": "uuid",
  "minion_context": {
    "name": "string",
    "capabilities": ["string"],
    "memory": ["string"],
    "past_work": ["string"]
  },
  "company_context": {
    "name": "string",
    "industry": "string",
    "structure": "string"
  }
}
```

### Execution Process

```
1. Receive work unit
2. Build execution context (company, minion, memory, knowledge)
3. Call Executor Prompt to Qwen
4. Generate deliverable
5. Evaluate confidence score
6. Store execution metadata
7. Return deliverable
```

### Output

```json
{
  "work_unit_id": "uuid",
  "deliverable_id": "uuid",
  "content": "string",
  "deliverable_type": "report|document|analysis|strategy|code|design",
  "confidence_score": 0.87,
  "execution_time_ms": 3400,
  "metadata": {
    "model_used": "qwen-large",
    "tokens_used": 2150,
    "temperature": 0.7
  }
}
```

### Executor Prompt Template

```
You are {MINION_NAME}, a {CAPABILITY} specialist at {COMPANY_NAME}.

Your Role: {POSITION} in {DEPARTMENT}

Past Experience:
{MEMORY_CONTEXT}

Company Context:
{COMPANY_CONTEXT}

Task: {TASK_TITLE}
Description: {TASK_DESCRIPTION}

Produce a high-quality deliverable that:
1. Addresses the task
2. Applies past learnings
3. Maintains company standards
4. Is immediately actionable

Format: {REQUIRED_FORMAT}
```

---

## Learning Engine

### Purpose

Update agent memory, reputation, and capabilities after task completion.

### Input

```json
{
  "work_unit_id": "uuid",
  "minion_id": "uuid",
  "task_title": "string",
  "deliverable": "string",
  "review_feedback": "string",
  "review_score": 0.92,
  "completion_time_hours": 2.5,
  "deadline_hours": 4.0
}
```

### Learning Process

```
1. Analyze task outcome
2. Extract key learnings
3. Update memory objects
4. Recalculate reputation
5. Increase capability experience points
6. Update capability level if threshold met
7. Store learning metadata
```

### Output

```json
{
  "minion_id": "uuid",
  "updates": {
    "memory_created": true,
    "memory_id": "uuid",
    "reputation_change": 0.02,
    "new_reputation": 0.87,
    "capability_updates": [
      {
        "capability": "Research",
        "level_before": 3,
        "level_after": 3,
        "xp_gained": 25
      }
    ]
  }
}
```

### Learning Triggers

- ✅ Task completion
- ❌ Task failure
- ✅ Positive review
- ⚠️ Negative review
- 🔄 Task revision
- 🚀 Capability gap discovered

---

## Negotiation Engine

### Purpose

Handle capability mismatches and agent negotiations.

### Input

```json
{
  "work_unit_id": "uuid",
  "assigned_minion_id": "uuid",
  "required_capabilities": ["Accounting"],
  "minion_capabilities": ["Marketing", "Sales"],
  "negotiation_type": "capability_mismatch"
}
```

### Negotiation Rules

**Rule 1: Capability Match**
- If all required capabilities at level ≥ 2: Accept
- If some missing: Offer redirect
- If major gap: Escalate

**Rule 2: Learning Opportunity**
- If minion level 1-2 in required skill: Suggest pair work
- If level 3+: Accept despite mismatch

**Rule 3: Urgency**
- High priority + good fit: Accept even with gap
- Low priority + poor fit: Always redirect

### Output

```json
{
  "negotiation_id": "uuid",
  "decision": "accept|reject|redirect|escalate",
  "reason": "string",
  "recommendation": {
    "minion_id": "uuid (if redirect)",
    "reasoning": "string"
  }
}
```

---

## Collaboration Engine

### Purpose

Facilitate inter-minion communication and collaboration.

### Features

- Message routing
- Question resolution
- Review coordination
- Escalation tracking

### Collaboration Flow

```
1. Minion A sends message to Minion B
2. Router delivers to inbox
3. Minion B receives notification
4. Minion B responds
5. Response stored in both inboxes
6. Conversation tracked for memory
```

---

## Context Builder

### Purpose

Assemble all relevant context for brain operations.

### Context Components

**Company Context:**
- Company name, industry, description
- Organization structure
- Total minions
- Active projects

**Minion Context:**
- Profile (name, position, department)
- Capabilities and levels
- Reputation score
- Recent work history

**Memory Context:**
- Similar past tasks
- Past decisions
- Lessons learned
- Relevant knowledge

**Task Context:**
- Task description
- Requirements
- Priority
- Timeline

### Context Assembly

```python
def build_context(company_id, minion_id, task_id):
    company = fetch_company(company_id)
    minion = fetch_minion(minion_id)
    memory = retrieve_relevant_memory(minion_id, task_id)
    task = fetch_task(task_id)
    
    return {
        "company": company,
        "minion": minion,
        "memory": memory,
        "task": task
    }
```

---

## Brain Service Endpoints

### POST /brain/health

Health check endpoint.

### POST /brain/plan

```
Input: { goal_id, goal_title, goal_description, company_id }
Output: { objectives[], work_units[] }
```

### POST /brain/assign

```
Input: { work_unit_id, required_capabilities, minions[] }
Output: { assigned_minion_id, score, reasoning }
```

### POST /brain/execute

```
Input: { work_unit_id, minion_id, company_id }
Output: { deliverable_id, content, confidence_score }
```

### POST /brain/learn

```
Input: { work_unit_id, minion_id, review_feedback, review_score }
Output: { memory_created, reputation_change, capability_updates }
```

### POST /brain/negotiate

```
Input: { work_unit_id, minion_id, required_capabilities }
Output: { decision, recommendation }
```

---

## Integration with Backend

**All Brain outputs:**
- Are validated by Backend
- Trigger backend updates
- Generate system events
- Are stored in database

**Backend → Brain:**
- Goals, Tasks, Feedback
- Company & Minion context
- Memory requests

**Brain → Backend:**
- Plans, Assignments, Deliverables
- Memory objects, Learning updates
- Negotiation decisions

---

## Performance Targets

- Planning: < 3 seconds
- Assignment: < 1 second
- Execution: < 10 seconds (varies by task)
- Learning: < 500ms

---

## Error Handling

```json
{
  "error": true,
  "error_code": "CAPABILITY_MISMATCH|CONTEXT_ERROR|API_ERROR",
  "message": "string",
  "fallback_action": "redirect|escalate|retry"
}
```

