import { Field, ObjectType, ID, InputType } from '@nestjs/graphql';
import { PaymentType } from '../common/enums';

@ObjectType()
export class PaymentMethod {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field(() => PaymentType)
  type: PaymentType;

  @Field()
  last4: string;

  @Field()
  holderName: string;

  @Field()
  isDefault: boolean;

  @Field()
  createdAt: Date;
}

@InputType()
export class AddPaymentInput {
  @Field(() => PaymentType)
  type: PaymentType;

  @Field()
  last4: string;

  @Field()
  holderName: string;

  @Field({ defaultValue: false })
  isDefault: boolean;
}

@InputType()
export class UpdatePaymentInput {
  @Field(() => PaymentType, { nullable: true })
  type?: PaymentType;

  @Field({ nullable: true })
  last4?: string;

  @Field({ nullable: true })
  holderName?: string;

  @Field({ nullable: true })
  isDefault?: boolean;
}
