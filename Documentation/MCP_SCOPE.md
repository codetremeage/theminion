# THE MINION — SCOPE MCP

## Purpose

Explicit scope document: what MUST build, what's NICE TO HAVE, and what to AVOID during hackathon.

---

## MUST BUILD (MVP - Required)

### Authentication System ✅

**Features:**
- User registration
- User login
- JWT authentication
- Session management
- Password reset (basic)

**Why:** Judges need to see user persistence

---

### Company Creation & Management ✅

**Features:**
- Create company
- Update company name/description
- View company profile
- Switch between companies
- Delete company (owner only)

**Why:** Foundation of the system

---

### Organization Builder ✅

**Features:**
- Create departments
- Create positions
- Create hierarchy
- Visual organization tree
- Edit structure
- Delete structure

**Requirement:** Hierarchical display, not just flat list

**Why:** Shows company structure is customizable

---

### Minion Creation & Management ✅

**Features:**
- Create minion (name, position, department)
- Assign capabilities
- Set authority level
- View minion list
- View minion profile
- Update minion info
- Delete minion

**Requirement:** Minions must appear as individuals, not generic agents

**Why:** Core of the "company" concept

---

### Planning Engine ✅

**Features:**
- Create goal
- Goal → Objectives (AI-generated)
- Objectives → Work Units (AI-generated)
- View plan structure
- Edit plan if needed
- Priority assignment

**Requirement:** Must call Brain service and return structured plan

**Why:** Shows AI can decompose complex goals

---

### Assignment Engine ✅

**Features:**
- Automatic work unit assignment
- Assign minion based on capabilities
- Show assignment score
- Show reasoning
- Display alternatives
- Option to manually override
- Negotiation handling

**Requirement:** Must use scoring algorithm, visible to judges

**Why:** Shows intelligent matching

---

### Execution Engine ✅

**Features:**
- Work unit status tracking
- Execute task (call Brain)
- Generate deliverable
- Show progress
- Track completion time
- Display results
- Deliverable download

**Requirement:** Real content generation from Qwen, not fake data

**Why:** Judges want to see actual AI output

---

### Work Unit Management ✅

**Features:**
- Create work unit (manual or from plan)
- View work units
- Track status
- Assign work units
- Review work units
- Mark complete
- View history

**Statuses Required:**
- Pending
- Assigned
- Executing
- Reviewing
- Completed
- Failed

**Why:** Core workflow visibility

---

### Communication System ✅

**Features:**
- Send message between minions
- Message types (request, question, review, escalation)
- Inbox/Outbox
- Message history
- Real-time notifications (Socket.IO)
- Read/unread status

**Requirement:** Real-time Socket.IO updates

**Why:** Shows minions collaborating

---

### Memory Engine ✅

**Features:**
- Create memory after task completion
- Store memory type (success, failure, learning)
- Retrieve relevant memories
- Display memory dashboard
- Show learning history
- Update minion capabilities after tasks

**Requirement:** Memory must visibly affect future decisions

**Why:** Shows system learning over time

---

### Dashboard & Visualization ✅

**Features:**
- Company dashboard (overview)
- Minion society dashboard (grid view)
- Minion profiles
- Work unit dashboard
- Activity feed (real-time)
- Task completion metrics
- Agent status visibility

**Requirement:** Real-time updates via Socket.IO

**Why:** Judges need to see "company alive" feeling

---

### Real-time Updates ✅

**Features:**
- Socket.IO integration
- Event broadcasting
- Live status updates
- Message notifications
- Activity feed updates
- No page refreshes needed

**Requirement:** All screens update live

**Why:** Core experience requirement

---

### Database & Persistence ✅

**Stack:**
- PostgreSQL (production data)
- Redis (caching, real-time)
- Prisma ORM
- Migrations
- Seed data

**Requirement:** All data persists across sessions

---

### Backend API ✅

**Stack:**
- NestJS
- TypeScript
- Proper error handling
- DTO validation
- Authentication middleware
- CORS configured

---

### Frontend UI ✅

**Stack:**
- Next.js 15
- TypeScript
- TailwindCSS
- shadcn/ui
- Zustand state management
- React Hook Form
- Zod validation
- Socket.IO client

---

### Brain Service ✅

**Stack:**
- FastAPI
- Python
- Qwen Cloud API integration
- Prompt templates
- Error handling
- Context building

**Endpoints Required:**
- POST /brain/plan
- POST /brain/assign
- POST /brain/execute
- POST /brain/learn
- POST /brain/negotiate

---

---

## NICE TO HAVE (If Time Permits)

### Negotiation Engine 🟡

**Features:**
- Minion rejection of mismatched work
- Suggestions for alternatives
- Escalation to supervisor
- Resolution tracking

**Why:** Makes agent society feel more realistic

**Effort:** Medium
**Demo Impact:** High

---

### Reputation System 🟡

**Features:**
- Track minion reputation
- Reputation affects assignments
- Display reputation badges
- Reputation history

**Why:** Shows consequences of quality

**Effort:** Low
**Demo Impact:** Medium

---

### Advanced Analytics 🟡

**Features:**
- Task completion charts
- Team productivity metrics
- Capability growth tracking
- Workload distribution
- Success rate graphs
- Time tracking analytics

**Why:** Shows data-driven insights

**Effort:** Medium
**Demo Impact:** Medium

---

### Chief Operations Minion (COM) 🟡

**Features:**
- System-level monitoring agent
- Generates company summaries
- Detects risks
- Recommends hiring
- Suggests restructuring
- Provides insights

**Why:** Shows meta-level intelligence

**Effort:** Medium
**Demo Impact:** Very High

---

### Company Playbooks 🟡

**Features:**
- Pre-built industry templates
- Quick company setup
- Suggested departments
- Suggested minion profiles
- Suggested capabilities

**Examples:**
- Software Company
- Marketing Agency
- SaaS Startup
- E-commerce

**Why:** Reduces friction for new users

**Effort:** Low (mostly content)
**Demo Impact:** Low

---

### Advanced Memory Retrieval 🟡

**Features:**
- Semantic search of memories
- Memory ranking by relevance
- Memory clustering
- Knowledge graph

**Why:** Improves decision quality

**Effort:** High
**Demo Impact:** Low (backend feature)

---

### Department-Level Permissions 🟡

**Features:**
- Manager role restrictions
- Department-scoped work
- Department-scoped analytics
- Delegation hierarchy

**Why:** Realistic enterprise feature

**Effort:** Medium
**Demo Impact:** Low

---

### Email Notifications 🟡

**Features:**
- Email on assignment
- Email on review request
- Email on completion
- Daily digest

**Why:** Real-world feature

**Effort:** Low
**Demo Impact:** Low

---

### Audit Trail 🟡

**Features:**
- Log all changes
- Who did what when
- Reversible actions
- Compliance report

**Why:** Enterprise requirement

**Effort:** Low
**Demo Impact:** Very Low

---

---

## DO NOT BUILD (Out of Scope)

### ❌ Billing & Payments

- Stripe integration
- Subscription plans
- Usage tracking
- Invoice generation
- Payment processing

**Why:** Not part of hackathon scope
**Effort Saved:** High

---

### ❌ Marketplace

- Minion marketplace
- Sharing templates
- Community features
- Buying/selling agents

**Why:** Too complex for hackathon
**Effort Saved:** Very High

---

### ❌ Mobile App

- Native iOS app
- Native Android app
- Mobile-specific UI

**Why:** Desktop web is sufficient
**Effort Saved:** Very High

---

### ❌ Complex Integrations

- Salesforce
- HubSpot
- Slack
- Calendar systems
- Email servers

**Why:** Distracts from core demo
**Effort Saved:** High

---

### ❌ Multi-Tenant SaaS Complexity

- Tenant isolation
- Multi-currency
- Compliance (GDPR, SOC2)
- Advanced security
- SSO/OAuth

**Why:** Single-tenant demo is sufficient
**Effort Saved:** High

---

### ❌ Vector Database / Semantic Search

- Pinecone/Weaviate integration
- Embedding models
- Advanced semantic memory

**Why:** Basic memory is sufficient for demo
**Effort Saved:** Medium

---

### ❌ Advanced AI Features

- Custom LLM fine-tuning
- Agent specialization training
- Complex negotiation protocols
- Decision trees

**Why:** Qwen API out-of-box is enough
**Effort Saved:** Very High

---

### ❌ Mobile Responsiveness

- Full mobile UI
- Touch optimization
- Mobile navigation

**Why:** Judges use desktop browsers
**Effort Saved:** Low

---

### ❌ Dark Mode

- Dark theme
- Theme toggling
- Preference persistence

**Why:** Nice to have, not required
**Effort Saved:** Low

---

### ❌ Advanced Reporting

- Custom report builder
- PDF export
- Scheduled reports
- Advanced filtering

**Why:** Basic dashboard sufficient
**Effort Saved:** Low

---

---

## Feature Priority Matrix

### Priority 1 (Do First)

1. Authentication
2. Company & Organization
3. Minion Creation
4. Backend API
5. Frontend UI framework
6. Database schema

**Est. Time:** Days 1-4

---

### Priority 2 (Do Second)

1. Planning Engine
2. Assignment Engine
3. Work Unit Management
4. Execution Engine
5. Dashboard basics

**Est. Time:** Days 5-9

---

### Priority 3 (Do Third)

1. Memory Engine
2. Communication System
3. Real-time updates
4. Activity feed
5. Minion profiles

**Est. Time:** Days 10-12

---

### Priority 4 (Polish if Time)

1. Chief Operations Minion
2. Advanced analytics
3. Error handling
4. Performance optimization
5. UI polish

**Est. Time:** Days 13-14

---

## Risk Mitigation

### High Risk Items

1. **Brain Service API** - Qwen Cloud integration might have issues
   - Mitigation: Mock responses ready before deadline

2. **Real-time Updates** - Socket.IO can be flaky
   - Mitigation: Graceful fallback to polling

3. **Scalability** - Large number of work units might slow system
   - Mitigation: Pagination and lazy loading

---

## Success Criteria

### Minimal Success
- ✅ Judge creates company
- ✅ Judge creates minions
- ✅ Judge creates goal
- ✅ AI generates plan
- ✅ AI assigns work
- ✅ Dashboard shows activity

### Strong Success
- ✅ All above plus:
- ✅ Minions communicate
- ✅ Work executes
- ✅ Memory created
- ✅ Real-time updates

### Exceptional Success
- ✅ All above plus:
- ✅ Chief Operations Minion
- ✅ Advanced analytics
- ✅ Negotiation system
- ✅ Polished UI
- ✅ Zero bugs during demo

---

## Decision: What to Cut if Behind

**If Day 10 arrives and you're behind:**

Cut in this order:
1. Negotiation system
2. Advanced analytics
3. Chief Operations Minion
4. Department permissions
5. Email notifications

**Never cut:**
- Authentication
- Planning/Assignment
- Execution
- Memory
- Real-time updates
- Dashboard

