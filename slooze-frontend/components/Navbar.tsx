'use client';

import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { ShoppingCartIcon, LogOutIcon } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl tracking-tight text-orange-600 hover:text-orange-700 transition">
          Slooze Eats
        </Link>
        <div className="flex items-center space-x-6">
          {user ? (
            <>
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-900 font-medium transition">Restaurants</Link>
              <Link href="/orders" className="text-gray-600 hover:text-gray-900 font-medium transition">My Orders</Link>
              {user.role === 'ADMIN' && (
                <Link href="/admin/payments" className="text-gray-600 hover:text-gray-900 font-medium transition">Payments</Link>
              )}
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l">
                <span className="text-sm text-gray-500 font-medium">{user.name} ({user.role})</span>
                <Link href="/checkout" className="relative text-gray-600 hover:text-orange-600 transition">
                  <ShoppingCartIcon className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <button onClick={logout} className="text-gray-500 hover:text-red-600 transition" title="Logout">
                  <LogOutIcon className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-600 hover:text-gray-900 font-medium transition">Log in</Link>
              <Link href="/login" className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition shadow-sm">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
