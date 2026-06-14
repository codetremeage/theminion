import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async createReview(deliverableId: string, dto: CreateReviewDto) {
    const review = await this.prisma.review.create({
      data: {
        deliverableId,
        score: dto.score,
        feedback: dto.feedback,
        status: dto.status,
      },
    });

    // Update deliverable status
    await this.prisma.deliverable.update({
      where: { id: deliverableId },
      data: { status: dto.status },
    });

    return review;
  }

  async getReview(id: string) {
    return this.prisma.review.findUnique({
      where: { id },
      include: { deliverable: true },
    });
  }

  async getDeliverableReviews(deliverableId: string) {
    return this.prisma.review.findMany({
      where: { deliverableId },
    });
  }

  async getReviewsByStatus(status: string) {
    return this.prisma.review.findMany({
      where: { status },
      include: { deliverable: true },
    });
  }
}
