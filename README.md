# THE MINION - Autonomous Company Operating System

**Tagline:** "Don't build a chatbot. Build a company."

---

## Quick Start (5 Minutes)

### Prerequisites
- Node.js 18+
- Python 3.10+
- PostgreSQL 15 or Docker
- Redis 7 or Docker
- Docker & Docker Compose (optional)

### Quickstart
```bash
cd /home/bote/Projects/theminions
npm install
cp .env.example .env
docker-compose up -d
npm run prisma:generate -w backend
npm run prisma:migrate -w backend
npm run prisma:seed -w backend
npm run dev
```

**Services Start On:**
- **Frontend:** http://localhost:3000 (React)
- **Backend:** http://localhost:3001 (NestJS API)
- **Brain:** http://localhost:8000 (FastAPI)

**Demo Login:**
- Email: `demo@theminion.com`
- Password: `demo123`

**📖 [See SETUP.md for detailed instructions](SETUP.md)**

---

## Project Structure

```
theminions/
├── backend/              # NestJS backend
│   ├── src/
│   │   ├── auth/        # Authentication
│   │   ├── companies/   # Company management
│   │   ├── organizations/ # Org structure
│   │   ├── minions/     # AI agents
│   │   ├── projects/    # Goals & projects
│   │   ├── work-units/  # Task management
│   │   ├── communications/ # Messaging
│   │   ├── memory/      # Learning system
│   │   ├── reviews/     # Work approval
│   │   ├── events/      # Event system
│   │   └── common/      # Shared utilities
│   └── prisma/          # ORM schema
├── frontend/            # Next.js frontend
│   ├── app/            # Next.js pages
│   ├── components/     # React components
│   ├── lib/            # Utilities
│   ├── store/          # Zustand state
│   ├── hooks/          # Custom hooks
│   └── types/          # TypeScript types
├── brain/              # FastAPI brain service
│   └── app/
│       ├── routers/    # API endpoints
│       ├── models/     # Data models
│       └── utils/      # AI/Qwen integration
└── [documentation MCPs]
```

---

## Architecture

```
Frontend (Next.js)
    ↓ (HTTP + WebSocket)
Backend (NestJS) ← → Database (PostgreSQL)
    ↓ (HTTP)           ↓ (Cache)
Brain Service (FastAPI) → Qwen Cloud API
    ↓ (Events via Socket.IO)
Real-time Updates
```

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, TypeScript, TailwindCSS, shadcn/ui, Zustand |
| Backend | NestJS, Prisma, PostgreSQL, Redis, Socket.IO |
| Brain | FastAPI, Python, Qwen Cloud API |
| Deployment | Vercel, Railway, Supabase |

---

## Core Features

✅ **Authentication** - User registration & login with JWT
✅ **Company Management** - Create and manage companies
✅ **Organization Builder** - Design company structure (departments, positions)
✅ **Minion Society** - Create AI employees with capabilities
✅ **Planning Engine** - Goal → Objectives → Work Units
✅ **Assignment Engine** - Intelligent task allocation
✅ **Execution Engine** - AI work generation
✅ **Communication System** - Inter-minion messaging
✅ **Memory Engine** - Learning from completed work
✅ **Real-time Updates** - Socket.IO event broadcasting
✅ **Dashboard** - Company overview and activity feed

---

## Development Workflow

### Day 1-2: Foundation
- [ ] Set up NestJS backend
- [ ] Database schema (Prisma)
- [ ] Authentication (JWT)
- [ ] Set up Next.js frontend
- [ ] Basic UI framework

### Day 3-4: Core Features
- [ ] Company creation
- [ ] Organization builder
- [ ] Minion creation

### Day 5-8: Intelligence
- [ ] Planning engine
- [ ] Assignment engine
- [ ] Brain service integration

### Day 9-12: Real-time
- [ ] Communication system
- [ ] Memory engine
- [ ] Socket.IO integration

### Day 13-14: Polish
- [ ] Dashboard refinement
- [ ] Bug fixes
- [ ] Demo preparation

---

## Documentation

See the `/docs` folder for detailed specs:

- **themasterPrompt.md** - Master specification
- **MCP_AGENTS.md** - Agent system
- **MCP_BRAIN.md** - Brain service
- **MCP_EVENTS.md** - Event system
- **MCP_PERMISSIONS.md** - RBAC
- **MCP_PROMPTS.md** - AI prompts
- **MCP_DEMO.md** - Demo sequence
- **MCP_DESIGN_SYSTEM.md** - UI/UX standards
- **MCP_SEED_DATA.md** - Demo data
- **MCP_PLAYBOOKS.md** - Industry templates
- **MCP_SCOPE.md** - Feature scope

---

## API Endpoints

### Authentication
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user

### Companies
- `POST /companies` - Create company
- `GET /companies` - List companies
- `GET /companies/:id` - Get company

### Brain Service
- `POST /brain/plan` - Generate plan from goal
- `POST /brain/assign` - Assign work to minion
- `POST /brain/execute` - Execute work unit
- `POST /brain/learn` - Update memory after task
- `POST /brain/negotiate` - Handle negotiation

---

## Contributing

1. Follow the architecture in the MCPs
2. Use TypeScript strict mode
3. Keep modules independent
4. Write DTOs for validation
5. Create reusable components

---

## Deployment

### Frontend (Vercel)
```bash
vercel --cwd frontend
```

### Backend (Railway)
```bash
railway up
```

### Database (Supabase)
- Use managed PostgreSQL
- Configure connection string in `.env`

### Brain Service (Railway)
```bash
railway up --cwd brain
```

---

## Support

For questions or issues, refer to the documentation MCPs or create a GitHub issue.

**Good luck building THE MINION! 🚀**

"Don't build a chatbot. Build a company."
