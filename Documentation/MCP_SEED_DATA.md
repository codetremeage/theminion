# THE MINION — SEED DATA MCP

## Purpose

Pre-populated demo data allowing judges to start instantly without data entry.

---

## Demo Company: TechCorp

A software development company launching a new product.

### Company Profile

```json
{
  "id": "techcorp-001",
  "name": "TechCorp",
  "industry": "Software",
  "description": "Building next-generation cloud solutions",
  "owner_id": "demo-user-001",
  "status": "active",
  "minion_count": 8,
  "created_at": "2026-06-01"
}
```

---

## Organization Structure

```
TechCorp
├── Engineering (3 minions)
│   ├── Lead Engineer
│   ├── Senior Developer  
│   └── QA Engineer
├── Marketing (2 minions)
│   ├── Marketing Manager
│   └── Content Specialist
├── Product (2 minions)
│   ├── Product Manager
│   └── Product Analyst
└── Operations (1 minion)
    └── Operations Manager
```

---

## Minions (Pre-created)

### 1. Alex Chen - Lead Engineer

```json
{
  "id": "minion-alex-001",
  "name": "Alex Chen",
  "position": "Lead Engineer",
  "department": "Engineering",
  "avatar": "AC",
  "primary_capability": "Coding",
  "capabilities": [
    {"name": "Coding", "level": 4, "xp": 320},
    {"name": "Architecture", "level": 3, "xp": 180},
    {"name": "Testing", "level": 2, "xp": 45}
  ],
  "reputation": 0.92,
  "status": "idle",
  "authority_level": 2,
  "completed_tasks": 12,
  "failed_tasks": 1,
  "success_rate": 0.92
}
```

### 2. Sarah Johnson - Senior Developer

```json
{
  "id": "minion-sarah-002",
  "name": "Sarah Johnson",
  "position": "Senior Developer",
  "department": "Engineering",
  "avatar": "SJ",
  "primary_capability": "Coding",
  "capabilities": [
    {"name": "Coding", "level": 4, "xp": 340},
    {"name": "Database Design", "level": 3, "xp": 160},
    {"name": "Performance", "level": 3, "xp": 140}
  ],
  "reputation": 0.95,
  "status": "working",
  "authority_level": 2,
  "completed_tasks": 10,
  "failed_tasks": 0,
  "success_rate": 1.0
}
```

### 3. James Lee - QA Engineer

```json
{
  "id": "minion-james-003",
  "name": "James Lee",
  "position": "QA Engineer",
  "department": "Engineering",
  "avatar": "JL",
  "primary_capability": "Testing",
  "capabilities": [
    {"name": "Testing", "level": 3, "xp": 210},
    {"name": "Automation", "level": 2, "xp": 120},
    {"name": "Documentation", "level": 2, "xp": 80}
  ],
  "reputation": 0.88,
  "status": "idle",
  "authority_level": 1,
  "completed_tasks": 15,
  "failed_tasks": 2,
  "success_rate": 0.88
}
```

### 4. Emma Wilson - Product Designer

```json
{
  "id": "minion-emma-004",
  "name": "Emma Wilson",
  "position": "Product Designer",
  "department": "Product",
  "avatar": "EW",
  "primary_capability": "Design",
  "capabilities": [
    {"name": "Design", "level": 4, "xp": 290},
    {"name": "UI/UX", "level": 4, "xp": 310},
    {"name": "User Research", "level": 2, "xp": 95}
  ],
  "reputation": 0.91,
  "status": "working",
  "authority_level": 1,
  "completed_tasks": 8,
  "failed_tasks": 1,
  "success_rate": 0.89
}
```

### 5. Mike Davis - Marketing Manager

```json
{
  "id": "minion-mike-005",
  "name": "Mike Davis",
  "position": "Marketing Manager",
  "department": "Marketing",
  "avatar": "MD",
  "primary_capability": "Marketing",
  "capabilities": [
    {"name": "Marketing", "level": 3, "xp": 220},
    {"name": "Strategy", "level": 3, "xp": 185},
    {"name": "Analysis", "level": 2, "xp": 105}
  ],
  "reputation": 0.85,
  "status": "idle",
  "authority_level": 2,
  "completed_tasks": 9,
  "failed_tasks": 2,
  "success_rate": 0.82
}
```

### 6. Lisa Martinez - Product Manager

```json
{
  "id": "minion-lisa-006",
  "name": "Lisa Martinez",
  "position": "Product Manager",
  "department": "Product",
  "avatar": "LM",
  "primary_capability": "Planning",
  "capabilities": [
    {"name": "Planning", "level": 3, "xp": 200},
    {"name": "Analysis", "level": 3, "xp": 190},
    {"name": "Strategy", "level": 2, "xp": 110}
  ],
  "reputation": 0.90,
  "status": "working",
  "authority_level": 2,
  "completed_tasks": 11,
  "failed_tasks": 1,
  "success_rate": 0.92
}
```

### 7. David Brown - Operations Manager

```json
{
  "id": "minion-david-007",
  "name": "David Brown",
  "position": "Operations Manager",
  "department": "Operations",
  "avatar": "DB",
  "primary_capability": "Operations",
  "capabilities": [
    {"name": "Operations", "level": 3, "xp": 180},
    {"name": "Planning", "level": 2, "xp": 125},
    {"name": "Analysis", "level": 2, "xp": 95}
  ],
  "reputation": 0.87,
  "status": "idle",
  "authority_level": 2,
  "completed_tasks": 13,
  "failed_tasks": 2,
  "success_rate": 0.87
}
```

### 8. Chris Taylor - Content Specialist

```json
{
  "id": "minion-chris-008",
  "name": "Chris Taylor",
  "position": "Content Specialist",
  "department": "Marketing",
  "avatar": "CT",
  "primary_capability": "Writing",
  "capabilities": [
    {"name": "Writing", "level": 3, "xp": 240},
    {"name": "Research", "level": 2, "xp": 130},
    {"name": "Marketing", "level": 2, "xp": 100}
  ],
  "reputation": 0.84,
  "status": "idle",
  "authority_level": 1,
  "completed_tasks": 16,
  "failed_tasks": 3,
  "success_rate": 0.84
}
```

---

## Projects (Pre-created)

### Project 1: Cloud Dashboard Launch

```json
{
  "id": "project-001",
  "title": "Cloud Dashboard Launch",
  "description": "Launch new cloud management dashboard",
  "status": "active",
  "priority": "high",
  "created_at": "2026-06-05",
  "objectives": 5,
  "completed_objectives": 2,
  "work_units": 15,
  "completed_work_units": 8
}
```

### Project 2: Mobile App Development

```json
{
  "id": "project-002",
  "title": "Mobile App Development",
  "description": "Develop iOS and Android apps",
  "status": "planning",
  "priority": "high",
  "created_at": "2026-06-08",
  "objectives": 4,
  "completed_objectives": 0,
  "work_units": 12,
  "completed_work_units": 0
}
```

---

## Work Units (Completed & In Progress)

### Completed Work Units

```json
{
  "id": "task-001",
  "title": "API Gateway Architecture",
  "assigned_to": "Alex Chen",
  "status": "completed",
  "priority": "high",
  "completed_at": "2026-06-10",
  "review_score": 0.92,
  "review_status": "approved"
}
```

```json
{
  "id": "task-002",
  "title": "Database Schema Design",
  "assigned_to": "Sarah Johnson",
  "status": "completed",
  "priority": "high",
  "completed_at": "2026-06-09",
  "review_score": 0.95,
  "review_status": "approved"
}
```

### In Progress Work Units

```json
{
  "id": "task-003",
  "title": "Authentication Service Implementation",
  "assigned_to": "Sarah Johnson",
  "status": "executing",
  "priority": "high",
  "assigned_at": "2026-06-11",
  "progress": 0.65,
  "estimated_completion": "2026-06-12"
}
```

```json
{
  "id": "task-004",
  "title": "Dashboard UI Wireframes",
  "assigned_to": "Emma Wilson",
  "status": "executing",
  "priority": "high",
  "assigned_at": "2026-06-11",
  "progress": 0.60,
  "estimated_completion": "2026-06-12"
}
```

---

## Recent Activity Feed

```
14:32  Sarah started: "Authentication Service Implementation"
14:40  Alex completed: "API Gateway Architecture"
14:42  James asked Sarah: "What auth method should we use?"
14:43  Sarah replied: "OAuth 2.0 - see Architecture Docs"
14:45  Review started on Alex's deliverable
14:50  Alex's deliverable approved (Score: 0.92)
14:52  Memory created: "OAuth implementation best practice"
14:55  Emma started: "Dashboard UI Wireframes"
15:10  Mike commented: "Great progress on launch prep!"
```

---

## Memory Objects (Sample)

### Memory 1: Successful API Gateway Implementation

```json
{
  "id": "memory-001",
  "minion_id": "minion-alex-001",
  "type": "success",
  "title": "API Gateway Architecture Successfully Implemented",
  "summary": "Designed and implemented scalable API gateway using microservices pattern",
  "content": "Successfully created API gateway that handles 10k+ requests/sec. Key learnings: use circuit breaker pattern, implement proper rate limiting, always test failure scenarios.",
  "importance": 0.92,
  "created_at": "2026-06-10",
  "source_task_id": "task-001"
}
```

### Memory 2: Database Performance Optimization

```json
{
  "id": "memory-002",
  "minion_id": "minion-sarah-002",
  "type": "experience",
  "title": "Database Query Optimization Techniques",
  "summary": "Learned proper indexing and query optimization strategies",
  "content": "Database performance critical for application success. Index selection matters. Query profiling essential. Always test with production-like data volumes.",
  "importance": 0.88,
  "created_at": "2026-06-09",
  "source_task_id": "task-002"
}
```

---

## Messages & Communications (Sample)

### Message 1: James to Sarah

```json
{
  "id": "message-001",
  "sender_id": "minion-james-003",
  "recipient_id": "minion-sarah-002",
  "type": "question",
  "subject": "Authentication Method Recommendation",
  "content": "Sarah, what auth method would you recommend for the API? JWT, OAuth, or session-based?",
  "status": "responded",
  "created_at": "2026-06-11T14:42:00Z"
}
```

### Message 2: Sarah's Reply

```json
{
  "id": "message-002",
  "sender_id": "minion-sarah-002",
  "recipient_id": "minion-james-003",
  "type": "response",
  "subject": "Re: Authentication Method Recommendation",
  "content": "OAuth 2.0 with JWT tokens. Best for security and scalability. See the Architecture Docs I created.",
  "status": "read",
  "created_at": "2026-06-11T14:43:00Z"
}
```

---

## Database Seed Script

```sql
-- Insert Company
INSERT INTO companies (id, name, industry, owner_id)
VALUES ('techcorp-001', 'TechCorp', 'Software', 'demo-user-001');

-- Insert Departments
INSERT INTO org_nodes (id, company_id, name, type)
VALUES 
  ('dept-eng-001', 'techcorp-001', 'Engineering', 'department'),
  ('dept-mkt-001', 'techcorp-001', 'Marketing', 'department'),
  ('dept-prod-001', 'techcorp-001', 'Product', 'department'),
  ('dept-ops-001', 'techcorp-001', 'Operations', 'department');

-- Insert Minions (8 records as shown above)
-- Insert Projects (2 records as shown above)
-- Insert Work Units (sample records)
-- Insert Messages (communication samples)
-- Insert Memory Objects (learning examples)
```

---

## What Makes Good Demo Data

✅ Multiple departments (not just one)
✅ Mix of completed and in-progress work
✅ Realistic communication between minions
✅ Visible learning/memory
✅ Good reputation scores (0.85-0.95 range)
✅ Different capability levels
✅ Recent activity (last few hours)
✅ Some failures to show realistic scenarios

---

## Data Refreshing

For repeated demos, reset data:

```bash
npm run seed:reset    # Clear all demo data
npm run seed:demo     # Reload fresh demo data
```

This ensures judges always see consistent, fresh demo every time.

