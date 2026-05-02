import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Country } from '../common/enums';

@Injectable()
export class RestaurantsService {
  constructor(private prisma: PrismaService) {}

  async findAll(country: Country) {
    return this.prisma.restaurant.findMany({
      where: { country },
      include: { menuItems: true },
    });
  }

  async findById(id: string, userCountry: Country) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
      include: { menuItems: true },
    });
    
    if (restaurant && restaurant.country !== userCountry) {
      throw new ForbiddenException('You cannot access restaurants from another country.');
    }
    
    return restaurant;
  }

  async getMenuItems(restaurantId: string) {
    return this.prisma.menuItem.findMany({
      where: { restaurantId },
    });
  }
}
