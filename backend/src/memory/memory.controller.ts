import { Controller, Post, Get, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { MemoryService } from './memory.service';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('memory')
@UseGuards(JwtAuthGuard)
export class MemoryController {
  constructor(private memoryService: MemoryService) {}

  @Post(':companyId')
  createMemory(
    @Param('companyId') companyId: string,
    @Body() dto: CreateMemoryDto,
  ) {
    return this.memoryService.createMemory(companyId, dto);
  }

  @Get(':companyId/list')
  getMemories(@Param('companyId') companyId: string) {
    return this.memoryService.getMemories(companyId);
  }

  @Get(':companyId/search')
  searchMemories(
    @Param('companyId') companyId: string,
    @Query('q') query: string,
  ) {
    return this.memoryService.searchMemories(companyId, query);
  }

  @Get(':id')
  getMemoryById(@Param('id') id: string) {
    return this.memoryService.getMemoryById(id);
  }

  @Delete(':id')
  deleteMemory(@Param('id') id: string) {
    return this.memoryService.deleteMemory(id);
  }
}
