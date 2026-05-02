import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { Restaurant, MenuItem } from './restaurants.types';
import { GqlAuthGuard } from '../common/guards';
import { CurrentUser } from '../common/decorators';
import { User } from '../users/users.types';

@Resolver(() => Restaurant)
@UseGuards(GqlAuthGuard)
export class RestaurantsResolver {
  constructor(private restaurantsService: RestaurantsService) {}

  @Query(() => [Restaurant])
  async restaurants(@CurrentUser() user: User) {
    return this.restaurantsService.findAll(user.country);
  }

  @Query(() => Restaurant, { nullable: true })
  async restaurant(@Args('id') id: string, @CurrentUser() user: User) {
    return this.restaurantsService.findById(id, user.country);
  }

  @Query(() => [MenuItem])
  async menuItems(@Args('restaurantId') restaurantId: string) {
    return this.restaurantsService.getMenuItems(restaurantId);
  }
}
