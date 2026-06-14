import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { PrismaService } from './common/prisma.service';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { OrganizationsModule } from './organizations/organizations.module';
import { MinionsModule } from './minions/minions.module';
import { ProjectsModule } from './projects/projects.module';
import { WorkUnitsModule } from './work-units/work-units.module';
import { CommunicationsModule } from './communications/communications.module';
import { MemoryModule } from './memory/memory.module';
import { ReviewsModule } from './reviews/reviews.module';
import { EventsModule } from './events/events.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({ global: true }),
    PassportModule,
    AuthModule,
    CompaniesModule,
    OrganizationsModule,
    MinionsModule,
    ProjectsModule,
    WorkUnitsModule,
    CommunicationsModule,
    MemoryModule,
    ReviewsModule,
    EventsModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
