import { Controller, Get, Patch, Post, Body, Param, UseGuards, Request, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obter perfil do usuário logado' })
  getProfile(@Request() req: any) {
    return this.usersService.findById(req.user.id);
  }

  @Patch('me')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar perfil' })
  updateProfile(@Request() req: any, @Body() dto: UpdateUserDto) {
    return this.usersService.update(req.user.id, dto);
  }

  @Post('me/document')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Enviar documento (CNH) para verificação' })
  @UseInterceptors(
    FileInterceptor('document', {
      storage: diskStorage({
        destination: join(process.cwd(), 'uploads', 'documents'),
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
      fileFilter: (req, file, cb) => {
        const allowed = /jpeg|jpg|png|pdf$/;
        const ext = extname(file.originalname).toLowerCase();
        if (!allowed.test(ext)) {
          cb(new BadRequestException('Apenas JPEG, PNG e PDF são permitidos'), false);
          return;
        }
        cb(null, true);
      },
    }),
  )
  uploadDocument(@Request() req: any, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Arquivo não enviado');
    return this.usersService.uploadDocument(req.user.id, file);
  }

  @Get('me/trips')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar viagens como passageiro' })
  getMyTrips(@Request() req: any) {
    return this.usersService.getMyTrips(req.user.id);
  }

  @Patch(':id/document-status')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Aprovar/rejeitar documento' })
  updateDocumentStatus(
    @Param('id') id: string,
    @Body() dto: { documentStatus: 'APPROVED' | 'REJECTED' },
  ) {
    return this.usersService.updateDocumentStatus(id, dto.documentStatus);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter perfil público' })
  getPublicProfile(@Param('id') id: string) {
    return this.usersService.findById(id);
  }
}
