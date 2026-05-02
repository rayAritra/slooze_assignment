import { Field, ObjectType, ID, Float } from '@nestjs/graphql';
import { Country } from '../common/enums';

@ObjectType()
export class MenuItem {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  description: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  category?: string;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field()
  restaurantId: string;
}

@ObjectType()
export class Restaurant {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  cuisine: string;

  @Field(() => Country)
  country: Country;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field(() => [MenuItem], { nullable: 'itemsAndList' })
  menuItems?: MenuItem[];
}
