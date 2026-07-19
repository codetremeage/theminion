# THE MINION - Complete Setup & Deployment Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- **Node.js** 18.x or higher
- **Python** 3.10 or higher  
- **Docker & Docker Compose** (optional but recommended)
- **PostgreSQL** 15 (or use Docker)
- **Redis** 7 (or use Docker)

### Step 1: Clone & Navigate
```bash
cd /home/bote/Projects/theminions
```

### Step 2: Install Root Dependencies
```bash
npm install
```

### Step 3: Configure Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your settings (or use defaults for local dev)
# Key variables:
# - DATABASE_URL=postgresql://user:password@localhost:5432/theminion
# - REDIS_URL=redis://localhost:6379
# - JWT_SECRET=your-secret-key
# - QWEN_API_KEY=your-qwen-key (optional for demo)
```

### Step 4: Start Services (Docker)
```bash
# Start PostgreSQL and Redis
docker-compose up -d

# Or if not using Docker, ensure they're running locally
```

### Step 5: Initialize Database
```bash
# Generate Prisma client
npm run prisma:generate -w backend

# Run migrations (creates schema)
npm run prisma:migrate -w backend

# Seed demo data (TechCorp company with 5 minions)
npm run prisma:seed -w backend
```

### Step 6: Start All Services
```bash
# From root directory - starts frontend, backend, and brain service
npm run dev

# Or start individually:
npm run dev -w backend    # Backend on :3001
npm run dev -w frontend   # Frontend on :3000
cd brain && uvicorn app.main:app --reload  # Brain service on :8000
```

### Step 7: Access Application
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api
- **Brain Service:** http://localhost:8000/docs
- **Demo Credentials:**
  - Email: `demo@theminion.com`
  - Password: `demo123`

---

## 📋 Complete Setup Steps

### Detailed Installation

#### 1. Backend Setup
```bash
cd backend
npm install

# Install additional dev dependencies for TypeScript
npm install --save-dev ts-node

# Generate Prisma client
npx prisma generate
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
```

#### 3. Brain Service Setup
```bash
cd brain
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

#### 4. Database Setup

**Using Docker (Recommended):**
```bash
docker-compose up -d
# Starts PostgreSQL on port 5432 and Redis on port 6379
```

**Manual PostgreSQL Setup:**
```bash
# Create database
createdb theminion

# Update .env
DATABASE_URL="postgresql://user:password@localhost:5432/theminion"
```

#### 5. Prisma Migrations
```bash
cd backend

# Create migration (after schema changes)
npx prisma migrate dev --name init

# Apply existing migrations
npx prisma migrate deploy

# Seed demo data
npx prisma db seed
```

### Database Schema

The application includes 20+ models:
- **Users & Auth:** User, CompanyMember
- **Organization:** Company, OrgNode, Position
- **Agents:** Minion, Capability, MinionCapability
- **Work:** Project, Objective, WorkUnit, Deliverable
- **Communication:** Message, MessageInbox, MessageOutbox
- **Knowledge:** Memory
- **Quality:** Review
- **Events:** SystemEvent

All models are defined in `backend/prisma/schema.prisma`

---

## ▶️ Running the Application

### Development Mode

**Option 1: Run All Services**
```bash
npm run dev  # From root - uses concurrently
```

**Option 2: Run Services Separately**
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev

# Terminal 3: Brain Service
cd brain && source venv/bin/activate && uvicorn app.main:app --reload
```

### Production Build

```bash
# Build backend
npm run build -w backend

# Build frontend
npm run build -w frontend

# Start production services
npm start -w backend
npm start -w frontend
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /auth/register       Register new user
POST   /auth/login          Login user (returns JWT token)
```

### Companies
```
POST   /companies           Create company
GET    /companies           List user's companies
GET    /companies/:id       Get company details
PUT    /companies/:id       Update company
```

### Organization
```
POST   /organizations/:companyId/nodes           Create department/team
GET    /organizations/:companyId/structure       Get org chart
PUT    /organizations/nodes/:id                   Update org node
DELETE /organizations/nodes/:id                   Delete org node
POST   /organizations/nodes/:nodeId/positions    Create position
```

### Minions
```
POST   /minions/:companyId                      Create minion
GET    /minions/:companyId/list                 List minions
GET    /minions/:id                             Get minion details
PUT    /minions/:id/status                      Update minion status
POST   /minions/:companyId/capabilities         Create capability
POST   /minions/:minionId/capabilities          Add capability to minion
```

### Projects & Work
```
POST   /projects/:companyId                     Create project
GET    /projects/:companyId/list                List projects
POST   /projects/:projectId/objectives          Create objective
POST   /work-units/:companyId                   Create work unit
PUT    /work-units/:id/status                   Update work unit status
POST   /work-units/:workUnitId/deliverables    Create deliverable
PUT    /work-units/deliverables/:id/approve    Approve deliverable
```

### Brain Service
```
POST   /brain/plan          Transform goal → objectives & work units
POST   /brain/assign        Find best minion for work unit
POST   /brain/execute       Generate deliverable content
POST   /brain/learn         Update memory & reputation
POST   /brain/negotiate     Handle capability mismatches
```

---

## 🔐 Environment Variables

Create `.env` in root directory:

```bash
# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/theminion
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRATION=7d

# API Configuration
BACKEND_PORT=3001
FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:3001

# Brain Service (Qwen Cloud)
QWEN_API_KEY=your-qwen-api-key-here
QWEN_MODEL=qwen-plus

# Optional
LOG_LEVEL=debug
NODE_ENV=development
```

---

## 📊 Seed Data

The database is automatically seeded with:

**TechCorp Company:**
- Owner: demo@theminion.com
- Status: Active

**Organization Structure:**
- Engineering Department
  - Backend Team (3 minions)
  - Frontend Team (2 minions)

**5 Minions:**
1. Alex Chen (Senior Backend Engineer) - Rep: 0.95
2. Sarah Williams (Backend Engineer) - Rep: 0.88
3. James Murphy (Frontend Engineer) - Rep: 0.85
4. Emma Davis (Frontend Engineer) - Rep: 0.82
5. Mike Johnson (Backend Engineer) - Rep: 0.80

**Projects & Work:**
- Q1 Product Launch project
- Backend API Implementation objective
- User Authentication work unit (assigned to Alex)

**Sample Data:**
- 4 capabilities (TypeScript, React, Database Design, System Design)
- Minion-capability assignments
- Sample messages between minions
- Memory objects with learnings
- System events showing activity

---

## 🧪 Testing the Application

### Demo Flow

1. **Visit Landing Page**
   ```
   http://localhost:3000
   ```

2. **Sign In**
   - Email: `demo@theminion.com`
   - Password: `demo123`

3. **Explore Dashboard**
   - View company overview and stats
   - See active work and completed tasks

4. **Navigate to Minion Society**
   - View all 5 AI employees (minions)
   - Check their status, reputation, and position
   - Click on a minion to see details

5. **Organization Builder**
   - See the hierarchical organization structure
   - View departments and teams
   - See minion assignments

6. **Projects & Goals**
   - View Q1 Launch Initiative project
   - See project progress and status

7. **Communications**
   - View inter-minion messages
   - Send messages to other minions

8. **Memory**
   - View learnings and insights
   - Search memory by tags or content

---

## 🐛 Troubleshooting

### Common Issues

**"Cannot connect to PostgreSQL"**
```bash
# Check if Docker container is running
docker ps | grep postgres

# Start if not running
docker-compose up -d postgres

# Or verify connection string in .env
```

**"Prisma client not found"**
```bash
npm run prisma:generate -w backend
```

**"Port 3000/3001 already in use"**
```bash
# Kill process using port
lsof -ti:3001 | xargs kill -9

# Or change port in environment
```

**"ModuleNotFoundError in Python"**
```bash
cd brain
source venv/bin/activate
pip install -r requirements.txt
```

**"CORS errors"**
- Ensure BACKEND_URL matches your frontend's API calls
- Check CORS configuration in `backend/src/main.ts`

---

## 📚 Architecture Overview

```
┌─────────────────────────────────────────┐
│     Frontend (Next.js)                  │
│     Port: 3000                          │
│     - React 19, TypeScript              │
│     - Zustand state management          │
│     - TailwindCSS styling               │
│     - Socket.IO client                  │
└──────────────┬──────────────────────────┘
               │ HTTP + WebSocket
┌──────────────▼──────────────────────────┐
│     Backend (NestJS)                    │
│     Port: 3001                          │
│     - 8 feature modules                 │
│     - Prisma ORM                        │
│     - Socket.IO server                  │
│     - JWT authentication                │
└──────────────┬──────────────────────────┘
               │ HTTP
┌──────────────▼──────────────────────────┐
│     Brain Service (FastAPI)             │
│     Port: 8000                          │
│     - Planning engine                   │
│     - Assignment algorithm              │
│     - Execution engine                  │
│     - Learning system                   │
│     - Qwen Cloud API integration        │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│     Data Layer                          │
│     - PostgreSQL (port 5432)            │
│     - Redis (port 6379)                 │
│     - Prisma schema (20+ models)        │
└─────────────────────────────────────────┘
```

---

## 🚢 Deployment

### Vercel (Frontend)
```bash
# Deploy frontend
vercel --cwd frontend

# Set environment variables in Vercel dashboard
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

### Railway (Backend)
```bash
# Deploy backend
railway up

# Configure environment variables
DATABASE_URL=...
REDIS_URL=...
JWT_SECRET=...
```

### Environment-Specific Configuration

**Development:**
- Localhost URLs
- Mock Qwen responses
- Debug logging

**Production:**
- HTTPS endpoints
- Real Qwen API integration
- Rate limiting
- Error tracking (Sentry)

---

## 📝 Next Steps

1. **Understand the Specifications**
   - Read `MCP_SCOPE.md` for feature breakdown
   - Review `MCP_ARCHITECTURE.md` for design decisions

2. **Customize Demo Data**
   - Edit `backend/prisma/seed.ts`
   - Run `npm run prisma:seed -w backend` to reseed

3. **Integrate Qwen API**
   - Get Qwen API key from Aliyun
   - Set `QWEN_API_KEY` in `.env`
   - Test `/brain/plan` endpoint

4. **Extend Functionality**
   - Add more capabilities to minions
   - Create custom projects
   - Build additional AI reasoning engines

---

## 💡 Tips & Best Practices

- Always run `prisma generate` after schema changes
- Use `npm run dev` to start all services together
- Check logs in browser console and terminal for errors
- Use `/docs` endpoint in FastAPI to test Brain API
- Enable verbose logging during development
- Commit seed data changes to version control

---

**Happy building! 🚀**

"Don't build a chatbot. Build a company."
