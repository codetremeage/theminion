import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCompanyDto) {
    return this.prisma.company.create({
      data: {
        name: dto.name,
        industry: dto.industry,
        description: dto.description,
        ownerId: dto.ownerId,
      },
    });
  }

  async findAll() {
    return this.prisma.company.findMany({
      include: { members: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.company.findUnique({
      where: { id },
      include: { members: true, minions: true, projects: true },
    });
  }
}
