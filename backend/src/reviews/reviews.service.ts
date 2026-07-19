import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async createReview(workUnitId: string, dto: CreateReviewDto) {
    const review = await this.prisma.review.create({
      data: {
        workUnitId,
        minionId: dto.minionId || '',
        score: dto.score,
        feedback: dto.feedback,
        status: dto.status,
      },
    });

    await this.prisma.workUnit.update({
      where: { id: workUnitId },
      data: {
        status: dto.status === 'approved' ? 'completed' : dto.status === 'rejected' ? 'failed' : 'reviewing',
      },
    });

    return review;
  }

  async getReview(id: string) {
    return this.prisma.review.findUnique({
      where: { id },
      include: { workUnit: true, minion: true },
    });
  }

  async getDeliverableReviews(workUnitId: string) {
    return this.prisma.review.findMany({
      where: { workUnitId },
    });
  }

  async getReviewsByStatus(status: string) {
    return this.prisma.review.findMany({
      where: { status },
      include: { workUnit: true, minion: true },
    });
  }
}
