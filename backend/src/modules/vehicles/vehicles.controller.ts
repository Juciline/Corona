import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { VehiclesService } from './vehicles.service';
import { CreateVehicleDto } from './dto';

@ApiTags('vehicles')
@Controller('vehicles')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class VehiclesController {
  constructor(private vehiclesService: VehiclesService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastrar veículo' })
  create(@Request() req: any, @Body() dto: CreateVehicleDto) {
    return this.vehiclesService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar veículos do usuário' })
  findByUser(@Request() req: any) {
    return this.vehiclesService.findByUser(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter veículo por ID' })
  findById(@Param('id') id: string) {
    return this.vehiclesService.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar veículo' })
  update(@Param('id') id: string, @Request() req: any, @Body() dto: CreateVehicleDto) {
    return this.vehiclesService.update(id, req.user.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover veículo' })
  remove(@Param('id') id: string, @Request() req: any) {
    return this.vehiclesService.remove(id, req.user.id);
  }
}
