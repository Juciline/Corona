import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RidesService } from './rides.service';
import { CreateRideDto, CreateRideRequestDto } from './dto';

@ApiTags('rides')
@Controller('rides')
export class RidesController {
  constructor(private ridesService: RidesService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar carona' })
  create(@Request() req: any, @Body() dto: CreateRideDto) {
    return this.ridesService.create(req.user.id, dto);
  }

  @Get('mine')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar caronas do motorista' })
  getMyRides(@Request() req: any) {
    return this.ridesService.getMyRides(req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Listar caronas' })
  @ApiQuery({ name: 'originLat', required: false })
  @ApiQuery({ name: 'originLng', required: false })
  @ApiQuery({ name: 'destinationLat', required: false })
  @ApiQuery({ name: 'destinationLng', required: false })
  @ApiQuery({ name: 'date', required: false })
  @ApiQuery({ name: 'minSeats', required: false })
  @ApiQuery({ name: 'maxPrice', required: false })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  findAll(@Query() query: any) {
    return this.ridesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter detalhes da carona' })
  findById(@Param('id') id: string) {
    return this.ridesService.findById(id);
  }

  @Post(':id/cancel')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cancelar carona' })
  cancel(@Param('id') id: string, @Request() req: any, @Body('reason') reason: string) {
    return this.ridesService.cancel(id, req.user.id, reason);
  }

  @Post(':id/start')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Iniciar viagem' })
  start(@Param('id') id: string, @Request() req: any) {
    return this.ridesService.start(id, req.user.id);
  }

  @Post(':id/complete')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Concluir viagem' })
  complete(@Param('id') id: string, @Request() req: any) {
    return this.ridesService.complete(id, req.user.id);
  }

  @Get(':id/requests')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar solicitações' })
  getRequests(@Param('id') id: string, @Request() req: any) {
    return this.ridesService.getRequests(id, req.user.id);
  }

  @Post(':id/requests')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Solicitar carona' })
  createRequest(@Param('id') id: string, @Request() req: any, @Body() dto: CreateRideRequestDto) {
    return this.ridesService.createRequest(id, req.user.id, dto);
  }

  @Post(':id/requests/:requestId/accept')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Aceitar solicitação' })
  acceptRequest(@Param('id') id: string, @Param('requestId') requestId: string, @Request() req: any) {
    return this.ridesService.acceptRequest(id, requestId, req.user.id);
  }

  @Post(':id/requests/:requestId/reject')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Rejeitar solicitação' })
  rejectRequest(@Param('id') id: string, @Param('requestId') requestId: string, @Request() req: any, @Body('reason') reason?: string) {
    return this.ridesService.rejectRequest(id, requestId, req.user.id, reason);
  }
}
