import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data (in correct order for foreign keys)
  await prisma.minionCapability.deleteMany();
  await prisma.capability.deleteMany();
  await prisma.deliverable.deleteMany();
  await prisma.review.deleteMany();
  await prisma.workUnit.deleteMany();
  await prisma.objective.deleteMany();
  await prisma.project.deleteMany();
  await prisma.position.deleteMany();
  await prisma.message.deleteMany();
  await prisma.messageInbox.deleteMany();
  await prisma.messageOutbox.deleteMany();
  await prisma.memory.deleteMany();
  await prisma.systemEvent.deleteMany();
  await prisma.companyMember.deleteMany();
  await prisma.minion.deleteMany();
  await prisma.orgNode.deleteMany();
  await prisma.company.deleteMany();
  await prisma.user.deleteMany();

  // Hash password for demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);

  // Create demo user
  const user = await prisma.user.create({
    data: {
      email: 'demo@theminion.com',
      password: hashedPassword,
      name: 'Demo User',
    },
  });

  // Create TechCorp company
  const company = await prisma.company.create({
    data: {
      name: 'TechCorp',
      industry: 'Technology',
      description: 'An innovative tech company powered by THE MINION',
      ownerId: user.id,
      status: 'active',
    },
  });

  // Add user as company member
  await prisma.companyMember.create({
    data: {
      userId: user.id,
      companyId: company.id,
      role: 'Owner',
    },
  });

  // Create organization structure
  const engineering = await prisma.orgNode.create({
    data: {
      companyId: company.id,
      name: 'Engineering',
      type: 'department',
    },
  });

  const backend = await prisma.orgNode.create({
    data: {
      companyId: company.id,
      name: 'Backend Team',
      type: 'team',
      parentId: engineering.id,
    },
  });

  const frontend = await prisma.orgNode.create({
    data: {
      companyId: company.id,
      name: 'Frontend Team',
      type: 'team',
      parentId: engineering.id,
    },
  });

  // Create positions
  const seniorEngineer = await prisma.position.create({
    data: {
      companyId: company.id,
      nodeId: backend.id,
      name: 'Senior Backend Engineer',
      description: 'Lead backend development efforts',
    },
  });

  const engineerPos = await prisma.position.create({
    data: {
      companyId: company.id,
      nodeId: backend.id,
      name: 'Backend Engineer',
      description: 'Develop and maintain backend services',
    },
  });

  const frontendPos = await prisma.position.create({
    data: {
      companyId: company.id,
      nodeId: frontend.id,
      name: 'Frontend Engineer',
      description: 'Build user interfaces and experiences',
    },
  });

  // Create capabilities (no companyId or level - those are on MinionCapability)
  const capabilities = await Promise.all([
    prisma.capability.create({
      data: {
        name: 'TypeScript',
        description: 'Node.js & TypeScript development',
      },
    }),
    prisma.capability.create({
      data: {
        name: 'React',
        description: 'React.js frontend development',
      },
    }),
    prisma.capability.create({
      data: {
        name: 'Database Design',
        description: 'SQL and database architecture',
      },
    }),
    prisma.capability.create({
      data: {
        name: 'System Design',
        description: 'Large-scale system design',
      },
    }),
  ]);

  // Create minions (AI employees)
  const minions = await Promise.all([
    prisma.minion.create({
      data: {
        companyId: company.id,
        name: 'Alex Chen',
        positionId: seniorEngineer.id,
        departmentId: backend.id,
        status: 'idle',
        reputation: 0.95,
        authorityLevel: 3,
      },
    }),
    prisma.minion.create({
      data: {
        companyId: company.id,
        name: 'Sarah Williams',
        positionId: engineerPos.id,
        departmentId: backend.id,
        status: 'working',
        reputation: 0.88,
        authorityLevel: 2,
      },
    }),
    prisma.minion.create({
      data: {
        companyId: company.id,
        name: 'James Murphy',
        positionId: frontendPos.id,
        departmentId: frontend.id,
        status: 'working',
        reputation: 0.85,
        authorityLevel: 2,
      },
    }),
    prisma.minion.create({
      data: {
        companyId: company.id,
        name: 'Emma Davis',
        positionId: frontendPos.id,
        departmentId: frontend.id,
        status: 'idle',
        reputation: 0.82,
        authorityLevel: 1,
      },
    }),
    prisma.minion.create({
      data: {
        companyId: company.id,
        name: 'Mike Johnson',
        positionId: engineerPos.id,
        departmentId: backend.id,
        status: 'reviewing',
        reputation: 0.80,
        authorityLevel: 1,
      },
    }),
  ]);

  // Assign capabilities to minions (level is on MinionCapability, not Capability)
  await Promise.all([
    prisma.minionCapability.create({
      data: { minionId: minions[0].id, capabilityId: capabilities[0].id, level: 5 },
    }),
    prisma.minionCapability.create({
      data: { minionId: minions[0].id, capabilityId: capabilities[2].id, level: 5 },
    }),
    prisma.minionCapability.create({
      data: { minionId: minions[0].id, capabilityId: capabilities[3].id, level: 4 },
    }),
    prisma.minionCapability.create({
      data: { minionId: minions[1].id, capabilityId: capabilities[0].id, level: 4 },
    }),
    prisma.minionCapability.create({
      data: { minionId: minions[1].id, capabilityId: capabilities[2].id, level: 3 },
    }),
    prisma.minionCapability.create({
      data: { minionId: minions[2].id, capabilityId: capabilities[1].id, level: 5 },
    }),
    prisma.minionCapability.create({
      data: { minionId: minions[3].id, capabilityId: capabilities[1].id, level: 3 },
    }),
  ]);

  // Create projects (use title, not name; status values must match enum)
  const project = await prisma.project.create({
    data: {
      companyId: company.id,
      title: 'Q1 Product Launch',
      description: 'Launch new features for Q1',
      status: 'ACTIVE',
    },
  });

  // Create objectives
  const objective = await prisma.objective.create({
    data: {
      projectId: project.id,
      title: 'Backend API Implementation',
      description: 'Implement core REST API endpoints',
      priority: 'HIGH',
    },
  });

  // Create work units (use assignedTo, not assignedMinionId; priority is String)
  const workUnit = await prisma.workUnit.create({
    data: {
      companyId: company.id,
      title: 'Implement User Authentication',
      description: 'Build JWT-based authentication system',
      objectiveId: objective.id,
      assignedTo: minions[0].id,
      status: 'IN_PROGRESS',
      priority: 'HIGH',
    },
  });

  // Create deliverable (use type, not format; no status field)
  const deliverable = await prisma.deliverable.create({
    data: {
      workUnitId: workUnit.id,
      content: 'JWT authentication system with refresh tokens',
      type: 'CODE',
    },
  });

  // Create review (use workUnitId, not deliverableId)
  await prisma.review.create({
    data: {
      workUnit: {
        connect: { id: workUnit.id },
      },
      minion: {
        connect: { id: minions[0].id },
      },
      score: 0.95,
      feedback: 'Excellent implementation with proper security practices',
      status: 'APPROVED',
    },
  });

  // Create messages (require recipientId, type, subject)
  await Promise.all([
    prisma.message.create({
      data: {
        companyId: company.id,
        senderId: minions[0].id,
        recipientId: minions[1].id,
        type: 'DIRECT',
        subject: 'Authentication Implementation Complete',
        content: 'Completed the authentication implementation. Ready for review.',
      },
    }),
    prisma.message.create({
      data: {
        companyId: company.id,
        senderId: minions[1].id,
        recipientId: minions[0].id,
        type: 'DIRECT',
        subject: 'Re: Authentication Implementation Complete',
        content: 'Great work! I\'ll integrate it with the API gateway.',
      },
    }),
  ]);

  // Create memories (require companyId, minionId, type, title, summary, content, importance)
  await Promise.all([
    prisma.memory.create({
      data: {
        companyId: company.id,
        minionId: minions[0].id,
        type: 'SUCCESS',
        title: 'JWT Authentication Pattern',
        summary: 'JWT authentication with refresh tokens is a reliable approach for stateless auth',
        content: 'Implemented JWT-based authentication with access and refresh tokens. Used short-lived access tokens (15min) and long-lived refresh tokens (7 days) with rotation. Stored refresh tokens in httpOnly cookies for security.',
        importance: 0.9,
      },
    }),
    prisma.memory.create({
      data: {
        companyId: company.id,
        minionId: minions[1].id,
        type: 'EXPERIENCE',
        title: 'Rate Limiting on Auth Endpoints',
        summary: 'Always implement rate limiting on authentication endpoints for security',
        content: 'Applied rate limiting of 5 requests per minute on login/register endpoints. Used Redis-backed sliding window algorithm. Prevented brute force attacks effectively during load testing.',
        importance: 0.85,
      },
    }),
  ]);

  // Create system events (use payload, not data)
  await Promise.all([
    prisma.systemEvent.create({
      data: {
        companyId: company.id,
        eventType: 'COMPANY_CREATED',
        payload: JSON.stringify({ companyName: company.name }),
      },
    }),
    prisma.systemEvent.create({
      data: {
        companyId: company.id,
        eventType: 'MINION_CREATED',
        payload: JSON.stringify({ minionName: minions[0].name }),
      },
    }),
    prisma.systemEvent.create({
      data: {
        companyId: company.id,
        eventType: 'WORK_UNIT_ASSIGNED',
        payload: JSON.stringify({ workUnitTitle: workUnit.title, minionName: minions[0].name }),
      },
    }),
  ]);

  console.log('✅ Database seeded successfully');
  console.log('📊 Created:');
  console.log(`  - 1 user: demo@theminion.com`);
  console.log(`  - 1 company: ${company.name}`);
  console.log(`  - 5 minions`);
  console.log(`  - 1 project with objectives and work units`);
  console.log(`  - Various memories, messages, and events`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
