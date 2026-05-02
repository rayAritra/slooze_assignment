import { Field, ObjectType, ID } from '@nestjs/graphql';
import { Country, Role } from '../common/enums';

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field(() => Role)
  role: Role;

  @Field(() => Country)
  country: Country;

  @Field()
  createdAt: Date;
}
