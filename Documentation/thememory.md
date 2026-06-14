THE MINION — MEMORY MCP
Purpose

Memory is what transforms Minions from AI calls into AI employees.

Without memory:

Task
↓
Response

With memory:

Experience
↓
Context
↓
Decision
↓
Improvement
Memory Philosophy

Every Minion should remember:

What happened

Why it happened

What worked

What failed

Who was involved

What was decided
Memory Layers
Layer 1

Agent Memory

Private to Minion.

Layer 2

Company Memory

Shared by all Minions.

Layer 3

Project Memory

Shared inside project scope.

Agent Memory

Stores:

Past Tasks

Past Reviews

Past Decisions

Past Conversations

Learned Knowledge

Entity:

memory_objects
Company Memory

Stores:

Policies

Best Practices

Historical Decisions

Lessons Learned

Company Knowledge

Entity:

company_memory
Project Memory

Stores:

Project Decisions

Project Documents

Project Outcomes

Project Lessons
Memory Types
EXPERIENCE

Example:

Created marketing campaign.
SUCCESS

Example:

Campaign achieved 22% conversion.
FAILURE

Example:

Campaign missed audience targeting.
DECISION

Example:

Selected supplier A.
OBSERVATION

Example:

Customer engagement peaks on weekends.
CONVERSATION

Example:

Finance requested budget review.
Memory Object Structure
{
  "id": "",
  "memory_type": "",
  "title": "",
  "summary": "",
  "content": "",
  "importance": 0.0,
  "source": "",
  "created_at": ""
}
Memory Importance Score

Range:

0.0 → 1.0

Formula:

Impact
+
Frequency
+
Recency
Retrieval Pipeline

When executing work:

Receive Task
↓
Identify Context
↓
Find Similar Tasks
↓
Find Relevant Decisions
↓
Find Relevant Conversations
↓
Find Relevant Knowledge
↓
Rank Results
↓
Inject Into Context
↓
Execute
Memory Ranking

Factors:

Similarity

Importance

Recency

Success Score
Memory Lifecycle
Create
↓
Store
↓
Retrieve
↓
Use
↓
Update
↓
Archive
Forgetting System

The system must not store everything forever.

Low-value memories:

Low Importance

Old

Unused

become archived.

Memory Categories
Personal

Project

Company

Capability

Decision

Conversation
Learning Triggers

Memory creation occurs after:

Task Completion

Task Failure

Review

Conversation

Decision

Escalation
Capability Learning

Example:

Marketing Capability
Level 5

After successful tasks:

Marketing Capability
Level 6
Reputation Learning

Tracks:

Quality

Reliability

Collaboration

Accuracy
Memory APIs
Create Memory
POST /memory/create
Retrieve Memory
POST /memory/retrieve
Rank Memory
POST /memory/rank
Archive Memory
POST /memory/archive
Future Memory Upgrades

After hackathon:

Vector Database

Knowledge Graph

Long-Term Memory

Semantic Search

Cross-Company Learning

Not needed for MVP.

MVP Memory Goal

A judge should be able to see:

Task Completed
↓
Memory Created
↓
Future Task Uses Memory
↓
Better Decision Made