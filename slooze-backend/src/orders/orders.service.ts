import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '../users/users.types';
import { CreateOrderInput, CheckoutInput } from './orders.types';
import { OrderStatus, Role } from '../common/enums';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(input: CreateOrderInput, user: User) {
    const restaurant = await this.prisma.restaurant.findFirst({
      where: { id: input.restaurantId, country: user.country },
    });

    if (!restaurant) {
      throw new ForbiddenException('Restaurant not found or access forbidden');
    }

    let totalAmount = 0;
    const itemsData: any[] = [];

    for (const item of input.items) {
      const menuItem = await this.prisma.menuItem.findUnique({
        where: { id: item.menuItemId },
      });
      if (!menuItem || menuItem.restaurantId !== restaurant.id) {
        throw new NotFoundException(`Menu item ${item.menuItemId} not found`);
      }
      totalAmount += menuItem.price * item.quantity;
      itemsData.push({
        menuItemId: menuItem.id,
        quantity: item.quantity,
        price: menuItem.price,
      });
    }

    return this.prisma.order.create({
      data: {
        userId: user.id,
        restaurantId: restaurant.id,
        totalAmount,
        country: user.country as any,
        status: OrderStatus.PENDING as any,
        items: {
          create: itemsData,
        },
      },
      include: {
        items: { include: { menuItem: true } },
        restaurant: true,
      },
    });
  }

  async getMyOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: { include: { menuItem: true } },
        restaurant: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOrder(orderId: string, userId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: { include: { menuItem: true } },
        restaurant: true,
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    if (order.userId !== userId) throw new ForbiddenException('You do not have access to this order');
    return order;
  }

  async checkout({ orderId, paymentMethodId }: { orderId: string; paymentMethodId: string }, user: User) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order || (order.userId !== user.id && user.role !== Role.ADMIN)) {
      throw new NotFoundException('Order not found or does not belong to you');
    }

    // Assume payment method validation could happen here using paymentMethodId
    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.PAID as any },
      include: {
        items: { include: { menuItem: true } },
        restaurant: true,
      },
    });
  }

  async cancelOrder(orderId: string, user: User) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order || order.userId !== user.id) {
      throw new NotFoundException('Order not found or does not belong to you');
    }
    if (order.status !== OrderStatus.PENDING && order.status !== OrderStatus.CONFIRMED) {
      throw new ForbiddenException('Order cannot be cancelled in its current status');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.CANCELLED as any },
      include: {
        items: { include: { menuItem: true } },
        restaurant: true,
      },
    });
  }
}
