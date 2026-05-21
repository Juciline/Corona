import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { MatchingService } from './matching.service';
import { SearchMatchDto } from './dto';

@ApiTags('matching')
@Controller('matching')
export class MatchingController {
  constructor(private matchingService: MatchingService) {}

  @Post('search')
  @ApiOperation({ summary: 'Buscar caronas com matching por trecho' })
  search(@Body() dto: SearchMatchDto) {
    return this.matchingService.findMatches(dto);
  }
}
