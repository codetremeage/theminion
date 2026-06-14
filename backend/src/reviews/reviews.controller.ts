import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('reviews')
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @Post('deliverables/:deliverableId')
  createReview(
    @Param('deliverableId') deliverableId: string,
    @Body() dto: CreateReviewDto,
  ) {
    return this.reviewsService.createReview(deliverableId, dto);
  }

  @Get(':id')
  getReview(@Param('id') id: string) {
    return this.reviewsService.getReview(id);
  }

  @Get('deliverables/:deliverableId/list')
  getDeliverableReviews(@Param('deliverableId') deliverableId: string) {
    return this.reviewsService.getDeliverableReviews(deliverableId);
  }

  @Get('status/:status')
  getReviewsByStatus(@Param('status') status: string) {
    return this.reviewsService.getReviewsByStatus(status);
  }
}
