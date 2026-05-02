import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order, CreateOrderInput, CheckoutInput } from './orders.types';
import { GqlAuthGuard, RolesGuard } from '../common/guards';
import { Roles, CurrentUser } from '../common/decorators';
import { User } from '../users/users.types';
import { Role } from '../common/enums';

@Resolver(() => Order)
@UseGuards(GqlAuthGuard, RolesGuard)
export class OrdersResolver {
  constructor(private ordersService: OrdersService) {}

  @Query(() => [Order])
  async myOrders(@CurrentUser() user: User) {
    return this.ordersService.getMyOrders(user.id);
  }

  @Query(() => Order)
  async order(@Args('id') id: string, @CurrentUser() user: User) {
    return this.ordersService.getOrder(id, user.id);
  }

  // All roles can create order
  @Mutation(() => Order)
  async createOrder(@Args('input') input: CreateOrderInput, @CurrentUser() user: User) {
    return this.ordersService.createOrder(input, user);
  }

  // Only Admin + Manager can checkout
  @Roles(Role.ADMIN, Role.MANAGER)
  @Mutation(() => Order)
  async checkout(@Args('orderId') orderId: string, @Args('paymentMethodId') paymentMethodId: string, @CurrentUser() user: User) {
    return this.ordersService.checkout({ orderId, paymentMethodId }, user);
  }

  // Only Admin + Manager can cancel
  @Roles(Role.ADMIN, Role.MANAGER)
  @Mutation(() => Order)
  async cancelOrder(@Args('orderId') orderId: string, @CurrentUser() user: User) {
    return this.ordersService.cancelOrder(orderId, user);
  }
}
