import { Controller, Post , Body,Param, Get, UseGuards} from '@nestjs/common';
import { ReviewsService } from './reviews.service.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { User } from '../user/entity/user.entity.js';
import { ReviewDto } from './dto/review.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';


@UseGuards(JwtAuthGuard)
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post(':productId')
  async makeReview(
    @Param('productId') productId: string,
    @currentUser()user:User,
    @Body()dto:ReviewDto){
      return await this.reviewsService.makeReview(productId,user,dto)

    }

    @Get(':productId')
    async getAproductReview(@Param('productId')productId: string){
      return await this.reviewsService.getAproductReviews(productId)
    }

    @Get()
    async getAllReviews(){
      return await this.reviewsService.getAllReviews()
    }
}
