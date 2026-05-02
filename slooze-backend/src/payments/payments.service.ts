import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddPaymentInput } from './payments.types';
import { User } from '../users/users.types';
import { Role } from '../common/enums';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async findAll(user: User) {
    if (user.role === Role.ADMIN) {
      return this.prisma.paymentMethod.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      return this.prisma.paymentMethod.findMany({
        where: { user: { role: Role.ADMIN, country: user.country as any } },
        orderBy: { createdAt: 'desc' },
      });
    }
  }

  async add(input: AddPaymentInput, userId: string) {
    if (input.isDefault) {
      await this.prisma.paymentMethod.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.paymentMethod.create({
      data: {
        userId,
        type: input.type,
        last4: input.last4,
        holderName: input.holderName,
        isDefault: input.isDefault,
      },
    });
  }

  async update(id: string, input: Partial<AddPaymentInput>, userId: string) {
    if (input.isDefault) {
      await this.prisma.paymentMethod.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }
    return this.prisma.paymentMethod.update({
      where: { id },
      data: input,
    });
  }

  async delete(id: string, userId: string) {
    const method = await this.prisma.paymentMethod.findUnique({ where: { id } });
    if (!method || method.userId !== userId) throw new NotFoundException('Payment method not found');
    
    await this.prisma.paymentMethod.delete({ where: { id } });
    return true;
  }
}
