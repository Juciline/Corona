import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class PaymentsService {
  private readonly PLATFORM_FEE_RATE = 0.10; // 10%

  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
  ) {}

  async createPaymentIntent(rideRequestId: string, userId: string) {
    const request = await this.prisma.rideRequest.findUnique({
      where: { id: rideRequestId },
      include: { ride: true },
    });

    if (!request) throw new NotFoundException('Solicitação não encontrada');
    if (request.passengerId !== userId) throw new BadRequestException('Acesso negado');
    if (request.status !== 'ACCEPTED') throw new BadRequestException('Solicitação não aceita');

    const platformFee = Math.round(request.amount * this.PLATFORM_FEE_RATE * 100) / 100;
    const driverAmount = request.amount - platformFee;

    const payment = await this.prisma.payment.create({
      data: {
        rideRequestId,
        amount: request.amount,
        platformFee,
        driverAmount,
        stripePaymentIntentId: `pi_mock_${Date.now()}`, // Mock for sandbox
        status: 'AUTHORIZED',
      },
    });

    // Update request payment status
    await this.prisma.rideRequest.update({
      where: { id: rideRequestId },
      data: { paymentStatus: 'AUTHORIZED' },
    });

    return {
      clientSecret: `pi_mock_secret_${payment.id}`,
      paymentId: payment.id,
    };
  }

  async handleWebhook(event: any) {
    // Mock webhook handler for Stripe events
    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.capturePayment(event.data.object.id);
        break;
      case 'payment_intent.payment_failed':
        await this.failPayment(event.data.object.id);
        break;
    }
  }

  private async capturePayment(stripePaymentIntentId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { stripePaymentIntentId },
      include: { rideRequest: { include: { ride: true } } },
    });
    if (!payment) return;

    await this.prisma.payment.update({
      where: { id: payment.id },
      data: { status: 'CAPTURED' },
    });

    await this.prisma.rideRequest.update({
      where: { id: payment.rideRequestId },
      data: { paymentStatus: 'CAPTURED' },
    });

    // Notify driver
    const driverId = payment.rideRequest.ride.driverId;
    await this.notifications.create(
      driverId,
      'PAYMENT_RECEIVED',
      'Pagamento recebido',
      `Pagamento de $ ${payment.driverAmount.toFixed(2)} confirmado`,
      { paymentId: payment.id },
    );
  }

  private async failPayment(stripePaymentIntentId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { stripePaymentIntentId },
    });
    if (!payment) return;

    await this.prisma.payment.update({
      where: { id: payment.id },
      data: { status: 'FAILED' },
    });

    await this.prisma.rideRequest.update({
      where: { id: payment.rideRequestId },
      data: { paymentStatus: 'FAILED' },
    });
  }
}
