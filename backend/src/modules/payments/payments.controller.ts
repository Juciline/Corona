import { Controller, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PaymentsService } from './payments.service';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post(':rideRequestId/create-intent')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar intenção de pagamento' })
  createIntent(@Param('rideRequestId') rideRequestId: string, @Request() req: any) {
    return this.paymentsService.createPaymentIntent(rideRequestId, req.user.id);
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Webhook do Stripe' })
  webhook(@Body() event: any) {
    return this.paymentsService.handleWebhook(event);
  }
}
