import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentMethod, AddPaymentInput, UpdatePaymentInput } from './payments.types';
import { GqlAuthGuard, RolesGuard } from '../common/guards';
import { Roles, CurrentUser } from '../common/decorators';
import { User } from '../users/users.types';
import { Role } from '../common/enums';

@Resolver(() => PaymentMethod)
@UseGuards(GqlAuthGuard, RolesGuard)
export class PaymentsResolver {
  constructor(private paymentsService: PaymentsService) {}

  @Roles(Role.ADMIN)
  @Mutation(() => PaymentMethod)
  async addPaymentMethod(@Args('input') input: AddPaymentInput, @CurrentUser() user: User) {
    return this.paymentsService.add(input, user.id);
  }

  @Roles(Role.ADMIN)
  @Mutation(() => PaymentMethod)
  async updatePaymentMethod(@Args('id') id: string, @Args('input') input: UpdatePaymentInput, @CurrentUser() user: User) {
    return this.paymentsService.update(id, input, user.id);
  }

  @Roles(Role.ADMIN)
  @Mutation(() => Boolean)
  async deletePaymentMethod(@Args('id') id: string, @CurrentUser() user: User) {
    return this.paymentsService.delete(id, user.id);
  }

  @Roles(Role.ADMIN, Role.MANAGER)
  @Query(() => [PaymentMethod])
  async paymentMethods(@CurrentUser() user: User) {
    return this.paymentsService.findAll(user);
  }
}
