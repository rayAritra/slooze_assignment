'use client';

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useMutation } from '@apollo/client';
import { CREATE_ORDER_MUTATION, GET_MY_ORDERS } from '../graphql/queries';

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, totalAmount, updateQuantity, removeItem, restaurantId, clearCart } = useCart();
  const { hasRole } = useAuth();
  const router = useRouter();

  const isMember = hasRole([Role.MEMBER]);
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const [createOrder, { loading: isCreating }] = useMutation(CREATE_ORDER_MUTATION, {
    refetchQueries: [{ query: GET_MY_ORDERS }],
  });

  const handleCheckout = async () => {
    if (items.length === 0 || !restaurantId) return;
    
    try {
      const { data } = await createOrder({
        variables: {
          input: {
            restaurantId,
            items: items.map(item => ({
              menuItemId: item.menuItemId,
              quantity: item.quantity,
            })),
          },
        },
      });
      
      clearCart();
      setIsOpen(false);
      
      // If member, go to order page. If Admin/Manager, go to checkout page
      if (isMember) {
        router.push(`/orders/${data.createOrder.id}`);
      } else {
        router.push(`/orders/${data.createOrder.id}/checkout`);
      }
    } catch (error) {
      alert((error as Error).message);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-orange-600 text-white p-4 rounded-full shadow-2xl hover:bg-orange-700 hover:scale-105 transition-all z-40 flex items-center"
      >
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
            {cartCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50" onClick={() => setIsOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col transform transition-transform">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-900 bg-gray-100 rounded-full p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.menuItemId} className="flex justify-between items-center">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <p className="text-orange-600 font-medium">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-1">
                        <button onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)} className="p-1 text-gray-500 hover:text-gray-900">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold w-4 text-center text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)} className="p-1 text-gray-500 hover:text-gray-900">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.menuItemId)} className="ml-4 text-gray-400 hover:text-red-500">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-between mb-4">
                  <span className="text-gray-500 font-medium">Total</span>
                  <span className="text-2xl font-black text-gray-900">${totalAmount.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={isCreating}
                  className="w-full block text-center bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-orange-700 transition disabled:opacity-50"
                >
                  {isCreating ? 'Creating Order...' : 'Proceed to Checkout'}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
