import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto';

@ApiTags('reviews')
@Controller()
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @Post('rides/:rideId/reviews')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Avaliar participante' })
  create(@Param('rideId') rideId: string, @Request() req: any, @Body() dto: CreateReviewDto) {
    return this.reviewsService.create(rideId, req.user.id, dto.targetId, dto.rating, dto.comment);
  }

  @Get('users/:id/reviews')
  @ApiOperation({ summary: 'Listar avaliações de um usuário' })
  findByUser(@Param('id') id: string) {
    return this.reviewsService.findByUser(id);
  }
}
