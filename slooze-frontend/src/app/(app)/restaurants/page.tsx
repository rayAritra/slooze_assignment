'use client';

import { useQuery } from '@apollo/client';
import { GET_RESTAURANTS } from '../../../graphql/queries';
import Link from 'next/link';
import { useAuth } from '../../../context/AuthContext';
import { MapPin } from 'lucide-react';

export default function RestaurantsPage() {
  const { user } = useAuth();
  const { data, loading, error } = useQuery(GET_RESTAURANTS, { skip: !user });

  if (!user) return null;
  if (loading) return <div className="text-center py-20 text-gray-500">Loading restaurants...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error.message}</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Restaurants in {user.country}</h1>
        <p className="text-gray-500 mt-2">Discover and order from the best places around you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.restaurants.map((restaurant: any) => (
          <Link href={`/restaurants/${restaurant.id}`} key={restaurant.id} className="group">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition duration-300 transform group-hover:-translate-y-1">
              <div 
                className="h-48 bg-gray-200 bg-cover bg-center group-hover:scale-105 transition duration-500"
                style={{ backgroundImage: `url(${restaurant.imageUrl || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'})` }}
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-black text-gray-900 group-hover:text-orange-600 transition">{restaurant.name}</h2>
                  <span className="bg-orange-100 text-orange-800 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                    {restaurant.cuisine}
                  </span>
                </div>
                <div className="flex items-center text-gray-500 text-sm mt-3 font-medium">
                  <MapPin className="w-4 h-4 mr-1" />
                  {restaurant.country} Region
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
