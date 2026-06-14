# THE MINION — PLAYBOOKS MCP

## Purpose

Pre-built industry templates allowing users to quickly set up company structure with suggested departments, positions, and minions.

---

## Playbook Framework

Each playbook includes:

```json
{
  "id": "playbook-software",
  "name": "Software Company",
  "description": "SaaS startup structure",
  "industry": "Software",
  "company_size": "Small",
  "departments": [...],
  "minion_templates": [...],
  "suggested_capabilities": [...]
}
```

---

## PLAYBOOK 1: SOFTWARE STARTUP

**Best For:** SaaS, app development, software companies

### Organization Structure

```
Founder / CEO
├── Engineering (4-5 roles)
│   ├── VP Engineering
│   ├── Backend Engineer
│   ├── Frontend Engineer
│   ├── DevOps Engineer
│   └── QA Engineer
├── Product (2 roles)
│   ├── Product Manager
│   └── Product Analyst
├── Marketing (2 roles)
│   ├── Marketing Manager
│   └── Content Specialist
├── Sales (1-2 roles)
│   └── Sales Manager
└── Operations (1 role)
    └── Operations Manager
```

### Departments

```json
[
  {
    "name": "Engineering",
    "description": "Product development and infrastructure",
    "roles": ["VP Engineering", "Backend Engineer", "Frontend Engineer", "DevOps Engineer", "QA Engineer"]
  },
  {
    "name": "Product",
    "description": "Product strategy and roadmap",
    "roles": ["Product Manager", "Product Analyst"]
  },
  {
    "name": "Marketing",
    "description": "Growth and brand",
    "roles": ["Marketing Manager", "Content Specialist"]
  },
  {
    "name": "Sales",
    "description": "Revenue generation",
    "roles": ["Sales Manager"]
  },
  {
    "name": "Operations",
    "description": "Admin and infrastructure",
    "roles": ["Operations Manager"]
  }
]
```

### Suggested Capabilities per Role

- **VP Engineering:** Coding, Architecture, Leadership, Team Management
- **Backend Engineer:** Coding, Database Design, API Design
- **Frontend Engineer:** Coding, UI/UX, Design Systems
- **DevOps Engineer:** Operations, Infrastructure, Automation
- **QA Engineer:** Testing, Automation, Documentation
- **Product Manager:** Planning, Analysis, Strategy, Design
- **Product Analyst:** Analysis, Data, Research
- **Marketing Manager:** Marketing, Strategy, Content
- **Content Specialist:** Writing, Marketing, Research
- **Sales Manager:** Sales, Strategy, Negotiation
- **Operations Manager:** Operations, Planning, Finance

---

## PLAYBOOK 2: MARKETING AGENCY

**Best For:** Marketing agencies, freelance studios, creative shops

### Organization Structure

```
Founder / Agency Head
├── Strategy & Planning (2 roles)
│   ├── Strategy Director
│   └── Account Manager
├── Creative Team (3 roles)
│   ├── Creative Director
│   ├── Graphic Designer
│   └── Copywriter
├── Digital Marketing (2 roles)
│   ├── Digital Marketing Manager
│   └── SEO Specialist
├── Campaign Execution (2 roles)
│   ├── Campaign Manager
│   └── Social Media Manager
└── Operations (1 role)
    └── Operations Manager
```

### Departments

```json
[
  {
    "name": "Strategy",
    "description": "Client strategy and planning",
    "roles": ["Strategy Director", "Account Manager"]
  },
  {
    "name": "Creative",
    "description": "Design and copywriting",
    "roles": ["Creative Director", "Graphic Designer", "Copywriter"]
  },
  {
    "name": "Digital Marketing",
    "description": "SEO and digital channels",
    "roles": ["Digital Marketing Manager", "SEO Specialist"]
  },
  {
    "name": "Campaign Execution",
    "description": "Campaign management and social",
    "roles": ["Campaign Manager", "Social Media Manager"]
  },
  {
    "name": "Operations",
    "description": "Admin and finance",
    "roles": ["Operations Manager"]
  }
]
```

### Suggested Capabilities per Role

- **Strategy Director:** Planning, Analysis, Strategy, Client Management
- **Account Manager:** Planning, Communication, Sales
- **Creative Director:** Design, Planning, Leadership
- **Graphic Designer:** Design, UI/UX, Brand Design
- **Copywriter:** Writing, Marketing, Creativity
- **Digital Marketing Manager:** Marketing, Strategy, Analysis
- **SEO Specialist:** Marketing, Analysis, Research
- **Campaign Manager:** Planning, Campaign Management
- **Social Media Manager:** Marketing, Writing, Communication
- **Operations Manager:** Operations, Finance, Planning

---

## PLAYBOOK 3: AGRICULTURE / FARM MANAGEMENT

**Best For:** Farms, agricultural companies, supply chain

### Organization Structure

```
Managing Director / CEO
├── Field Operations (3 roles)
│   ├── Field Manager
│   ├── Equipment Manager
│   └── Labor Coordinator
├── Input & Finance (2 roles)
│   ├── Finance Manager
│   └── Input Specialist
├── Farmer Success (2 roles)
│   ├── Farmer Support Manager
│   └── Training Specialist
├── Logistics (2 roles)
│   ├── Logistics Manager
│   └── Quality Inspector
└── Data & Analysis (1 role)
    └── Data Analyst
```

### Departments

```json
[
  {
    "name": "Field Operations",
    "description": "Farm operations and equipment",
    "roles": ["Field Manager", "Equipment Manager", "Labor Coordinator"]
  },
  {
    "name": "Finance & Input",
    "description": "Financial and supply management",
    "roles": ["Finance Manager", "Input Specialist"]
  },
  {
    "name": "Farmer Success",
    "description": "Farmer support and training",
    "roles": ["Farmer Support Manager", "Training Specialist"]
  },
  {
    "name": "Logistics",
    "description": "Supply chain and quality",
    "roles": ["Logistics Manager", "Quality Inspector"]
  },
  {
    "name": "Analytics",
    "description": "Data and insights",
    "roles": ["Data Analyst"]
  }
]
```

### Suggested Capabilities per Role

- **Field Manager:** Operations, Planning, Leadership, Agriculture
- **Equipment Manager:** Operations, Maintenance, Inventory
- **Labor Coordinator:** HR, Planning, Communication
- **Finance Manager:** Finance, Planning, Analysis
- **Input Specialist:** Sourcing, Supply Chain, Operations
- **Farmer Support Manager:** Support, Communication, Training
- **Training Specialist:** Training, Communication, Teaching
- **Logistics Manager:** Operations, Logistics, Planning
- **Quality Inspector:** Quality, Analysis, Testing
- **Data Analyst:** Analysis, Data, Research

---

## PLAYBOOK 4: CONSTRUCTION COMPANY

**Best For:** Construction firms, contractors, engineering

### Organization Structure

```
Owner / CEO
├── Project Management (3 roles)
│   ├── Project Manager
│   ├── Site Supervisor
│   └── Quality Manager
├── Planning & Estimation (2 roles)
│   ├── Estimator
│   └── Plan Coordinator
├── Operations (2 roles)
│   ├── Operations Manager
│   └── Supply Chain Manager
├── Finance & Admin (1 role)
│   └── Finance Manager
└── Safety (1 role)
    └── Safety Officer
```

### Departments

```json
[
  {
    "name": "Project Management",
    "description": "On-site project execution",
    "roles": ["Project Manager", "Site Supervisor", "Quality Manager"]
  },
  {
    "name": "Planning & Estimation",
    "description": "Project planning and estimation",
    "roles": ["Estimator", "Plan Coordinator"]
  },
  {
    "name": "Operations",
    "description": "Logistics and resources",
    "roles": ["Operations Manager", "Supply Chain Manager"]
  },
  {
    "name": "Finance & Admin",
    "description": "Financial management",
    "roles": ["Finance Manager"]
  },
  {
    "name": "Safety",
    "description": "Safety and compliance",
    "roles": ["Safety Officer"]
  }
]
```

### Suggested Capabilities per Role

- **Project Manager:** Planning, Leadership, Communication, Project Management
- **Site Supervisor:** Operations, Leadership, Quality
- **Quality Manager:** Quality, Analysis, Documentation
- **Estimator:** Analysis, Planning, Finance
- **Plan Coordinator:** Planning, Documentation, Communication
- **Operations Manager:** Operations, Logistics, Planning
- **Supply Chain Manager:** Logistics, Sourcing, Planning
- **Finance Manager:** Finance, Analysis, Planning
- **Safety Officer:** Safety, Compliance, Training

---

## PLAYBOOK 5: E-COMMERCE COMPANY

**Best For:** Online retail, marketplace, e-commerce

### Organization Structure

```
CEO / Founder
├── Product & Merchandising (3 roles)
│   ├── Product Manager
│   ├── Merchandiser
│   └── Inventory Manager
├── Technology (3 roles)
│   ├── Tech Lead
│   ├── Backend Engineer
│   └── Frontend Engineer
├── Marketing & Growth (3 roles)
│   ├── Growth Manager
│   ├── Content Manager
│   └── Paid Marketing Manager
├── Customer Operations (2 roles)
│   ├── Customer Success Manager
│   └── CS Specialist
└── Finance & Operations (1 role)
    └── Operations Manager
```

### Departments

```json
[
  {
    "name": "Product & Merchandising",
    "description": "Product and inventory management",
    "roles": ["Product Manager", "Merchandiser", "Inventory Manager"]
  },
  {
    "name": "Technology",
    "description": "Platform development",
    "roles": ["Tech Lead", "Backend Engineer", "Frontend Engineer"]
  },
  {
    "name": "Marketing & Growth",
    "description": "Customer acquisition and retention",
    "roles": ["Growth Manager", "Content Manager", "Paid Marketing Manager"]
  },
  {
    "name": "Customer Operations",
    "description": "Customer support and success",
    "roles": ["Customer Success Manager", "CS Specialist"]
  },
  {
    "name": "Finance & Operations",
    "description": "Financial and operational management",
    "roles": ["Operations Manager"]
  }
]
```

### Suggested Capabilities per Role

- **Product Manager:** Planning, Analysis, Strategy, User Research
- **Merchandiser:** Curation, Analysis, Marketing
- **Inventory Manager:** Operations, Planning, Analysis
- **Tech Lead:** Coding, Architecture, Leadership
- **Backend Engineer:** Coding, Database Design
- **Frontend Engineer:** Coding, Design, UI/UX
- **Growth Manager:** Marketing, Analysis, Strategy
- **Content Manager:** Writing, Marketing, Content Creation
- **Paid Marketing Manager:** Marketing, Analysis, Campaign Management
- **Customer Success Manager:** Support, Communication, Strategy
- **CS Specialist:** Support, Communication, Problem Solving
- **Operations Manager:** Operations, Planning, Finance

---

## PLAYBOOK 6: EDUCATION TECHNOLOGY

**Best For:** EdTech companies, online learning platforms, training

### Organization Structure

```
CEO / Founder
├── Product Development (3 roles)
│   ├── Product Manager
│   ├── Software Engineer
│   └── QA Engineer
├── Content & Curriculum (3 roles)
│   ├── Curriculum Director
│   ├── Content Creator
│   └── Subject Matter Expert
├── Growth & Marketing (2 roles)
│   ├── Growth Manager
│   └── Marketing Manager
├── Student Success (2 roles)
│   ├── Student Success Manager
│   └── Instructor Support
└── Operations (1 role)
    └── Operations Manager
```

### Departments

```json
[
  {
    "name": "Product Development",
    "description": "Platform and product",
    "roles": ["Product Manager", "Software Engineer", "QA Engineer"]
  },
  {
    "name": "Content & Curriculum",
    "description": "Learning content",
    "roles": ["Curriculum Director", "Content Creator", "Subject Matter Expert"]
  },
  {
    "name": "Growth & Marketing",
    "description": "User acquisition",
    "roles": ["Growth Manager", "Marketing Manager"]
  },
  {
    "name": "Student Success",
    "description": "Student support",
    "roles": ["Student Success Manager", "Instructor Support"]
  },
  {
    "name": "Operations",
    "description": "Admin and operations",
    "roles": ["Operations Manager"]
  }
]
```

### Suggested Capabilities per Role

- **Product Manager:** Planning, User Research, Strategy
- **Software Engineer:** Coding, Architecture
- **QA Engineer:** Testing, Quality
- **Curriculum Director:** Teaching, Planning, Leadership
- **Content Creator:** Writing, Design, Teaching
- **Subject Matter Expert:** Teaching, Analysis, Research
- **Growth Manager:** Marketing, Analysis, Strategy
- **Marketing Manager:** Marketing, Communication, Strategy
- **Student Success Manager:** Support, Communication, Teaching
- **Instructor Support:** Support, Teaching, Communication
- **Operations Manager:** Operations, Planning, Finance

---

## PLAYBOOK 7: HEALTHCARE / CLINIC MANAGEMENT

**Best For:** Clinics, medical practices, healthcare providers

### Organization Structure

```
Director / Medical Director
├── Clinical Operations (3 roles)
│   ├── Clinical Manager
│   ├── Nurse Coordinator
│   └── Medical Records Manager
├── Patient Services (2 roles)
│   ├── Patient Services Manager
│   └── Scheduler
├── Finance & Billing (2 roles)
│   ├── Billing Manager
│   └── Finance Coordinator
├── IT & Administration (1 role)
│   └── Administrator
└── Quality & Compliance (1 role)
    └── Compliance Officer
```

### Departments

```json
[
  {
    "name": "Clinical Operations",
    "description": "Clinical and medical management",
    "roles": ["Clinical Manager", "Nurse Coordinator", "Medical Records Manager"]
  },
  {
    "name": "Patient Services",
    "description": "Patient-facing operations",
    "roles": ["Patient Services Manager", "Scheduler"]
  },
  {
    "name": "Finance & Billing",
    "description": "Financial management",
    "roles": ["Billing Manager", "Finance Coordinator"]
  },
  {
    "name": "IT & Administration",
    "description": "Technology and administration",
    "roles": ["Administrator"]
  },
  {
    "name": "Quality & Compliance",
    "description": "Quality and regulatory compliance",
    "roles": ["Compliance Officer"]
  }
]
```

### Suggested Capabilities per Role

- **Clinical Manager:** Operations, Leadership, Healthcare Knowledge
- **Nurse Coordinator:** Healthcare, Communication, Coordination
- **Medical Records Manager:** Documentation, Organization, Compliance
- **Patient Services Manager:** Support, Communication, Planning
- **Scheduler:** Planning, Communication, Coordination
- **Billing Manager:** Finance, Operations, Compliance
- **Finance Coordinator:** Finance, Analysis, Documentation
- **Administrator:** Operations, Support, Communication
- **Compliance Officer:** Compliance, Documentation, Analysis

---

## Using Playbooks

### User Flow

```
1. Click "Create Company"
2. Select Industry (or "Custom")
3. If playbook selected:
   - Auto-populate departments
   - Show suggested structure
   - Allow edits before creation
4. Create company with playbook structure
```

### API Implementation

```json
POST /api/companies

{
  "name": "MyCompany",
  "industry": "Software",
  "playbook_id": "playbook-software"
}

Response creates:
- Company
- 5 departments
- 10-15 positions
- Ready for minion creation
```

### UI Template

```
Select Industry for Your Company

[Software Startup]
├── 5 departments
├── 15 positions
└── Suggested capabilities

[Marketing Agency]
├── 5 departments
├── 11 positions
└── Suggested capabilities

[Agriculture]
├── 5 departments
├── 11 positions
└── Suggested capabilities

[Construction]
├── 5 departments
├── 10 positions
└── Suggested capabilities

[E-commerce]
├── 5 departments
├── 11 positions
└── Suggested capabilities

[EdTech]
├── 5 departments
├── 11 positions
└── Suggested capabilities

[Healthcare]
├── 5 departments
├── 10 positions
└── Suggested capabilities

[Custom Structure]
└── Build from scratch
```

---

## Benefits

✅ Reduces setup time (5 minutes instead of 30+)
✅ Shows best practices
✅ Helps non-technical users
✅ Speeds up demo setup
✅ Increases adoption

---

## Future Playbooks

Consider adding:
- Tech Startup (heavy engineering focus)
- Media Company
- Consulting Firm
- Non-profit Organization
- Government Agency
- Banking/Finance
- Insurance
- Hospitality
- Transportation/Logistics
- Manufacturing

