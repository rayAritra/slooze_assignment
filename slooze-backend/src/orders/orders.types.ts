import { Field, ObjectType, ID, Float, InputType, Int } from '@nestjs/graphql';
import { Country, OrderStatus } from '../common/enums';
import { User } from '../users/users.types';
import { Restaurant, MenuItem } from '../restaurants/restaurants.types';

@ObjectType()
export class OrderItem {
  @Field(() => ID)
  id: string;

  @Field()
  orderId: string;

  @Field()
  menuItemId: string;

  @Field(() => MenuItem, { nullable: true })
  menuItem?: MenuItem;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  price: number;
}

@ObjectType()
export class Order {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field(() => User, { nullable: true })
  user?: User;

  @Field()
  restaurantId: string;

  @Field(() => Restaurant, { nullable: true })
  restaurant?: Restaurant;

  @Field(() => [OrderItem], { nullable: 'itemsAndList' })
  items?: OrderItem[];

  @Field(() => OrderStatus)
  status: OrderStatus;

  @Field(() => Float)
  totalAmount: number;

  @Field(() => Country)
  country: Country;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@InputType()
export class OrderItemInput {
  @Field()
  menuItemId: string;

  @Field(() => Int)
  quantity: number;
}

@InputType()
export class CreateOrderInput {
  @Field()
  restaurantId: string;

  @Field(() => [OrderItemInput])
  items: OrderItemInput[];
}

@InputType()
export class CheckoutInput {
  @Field()
  orderId: string;

  @Field()
  paymentMethodId: string;
}
