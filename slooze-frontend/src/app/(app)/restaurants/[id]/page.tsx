'use client';

import { useQuery } from '@apollo/client';
import { GET_RESTAURANT } from '../../../../graphql/queries';
import { useCart } from '../../../../context/CartContext';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import Link from 'next/link';

export default function RestaurantDetailPage() {
  const params = useParams();
  const { addItem, items, restaurantId } = useCart();
  
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  
  const { data, loading, error } = useQuery(GET_RESTAURANT, {
    variables: { id },
    skip: !id,
  });

  if (loading) return <div className="text-center py-20 text-gray-500">Loading menu...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error.message}</div>;
  if (!data?.restaurant) return <div className="text-center py-20">Restaurant not found</div>;

  const restaurant = data.restaurant;

  const handleAdd = (menuItem: any) => {
    if (restaurantId && restaurantId !== restaurant.id) {
      if (confirm('Adding this item will clear your cart from another restaurant. Continue?')) {
        addItem({ menuItemId: menuItem.id, name: menuItem.name, price: menuItem.price, quantity: 1 }, restaurant.id);
        alert('Item added! Previous cart cleared.');
      }
    } else {
      addItem({ menuItemId: menuItem.id, name: menuItem.name, price: menuItem.price, quantity: 1 }, restaurant.id);
      alert('Item added to cart!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/restaurants" className="inline-flex items-center text-gray-500 hover:text-orange-600 transition mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Restaurants
      </Link>

      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 mb-8 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${restaurant.imageUrl})` }}
        />
        <div className="relative z-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">{restaurant.name}</h1>
          <div className="flex items-center space-x-3">
            <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {restaurant.cuisine}
            </span>
            <span className="text-gray-500 font-medium">• {restaurant.country} Region</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-gray-900">Menu</h2>
        {items.length > 0 && restaurantId === restaurant.id && (
          <Link href={`/orders/checkout`} className="bg-orange-600 text-white font-bold py-2 px-4 rounded-xl hover:bg-orange-700 transition shadow-sm">
            Proceed to Checkout
          </Link>
        )}
      </div>
      
      <div className="space-y-4">
        {restaurant.menuItems.map((item: any) => {
          const cartItem = items.find(i => i.menuItemId === item.id);
          return (
            <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  {item.category && <span className="text-[10px] uppercase font-bold text-gray-400 border border-gray-200 px-2 rounded-full">{item.category}</span>}
                </div>
                <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                <div className="mt-3 font-black text-orange-600 text-lg">${item.price.toFixed(2)}</div>
              </div>
              <div className="flex flex-col items-end">
                <button 
                  onClick={() => handleAdd(item)}
                  className="bg-gray-50 hover:bg-orange-100 text-orange-600 p-4 rounded-2xl transition flex items-center justify-center border border-gray-100"
                >
                  <Plus className="w-6 h-6" />
                </button>
                {cartItem && (
                  <span className="text-xs font-bold text-gray-500 mt-2">{cartItem.quantity} in cart</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
