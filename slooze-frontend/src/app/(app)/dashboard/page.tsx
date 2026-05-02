'use client';

import { useAuth } from '../../../context/AuthContext';
import { useQuery } from '@apollo/client';
import { GET_MY_ORDERS } from '../../../graphql/queries';
import Link from 'next/link';
import { Store, ShoppingBag } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data } = useQuery(GET_MY_ORDERS);

  if (!user) return null;

  const orders = data?.myOrders || [];
  const pendingOrders = orders.filter((o: any) => o.status === 'PENDING').length;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
      <p className="text-gray-500 mb-8">Here's what's happening with your account today.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="bg-orange-100 p-4 rounded-2xl text-orange-600">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Total Orders</p>
            <h2 className="text-3xl font-black text-gray-900">{orders.length}</h2>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600">
            <Store className="w-8 h-8" />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Pending Orders</p>
            <h2 className="text-3xl font-black text-gray-900">{pendingOrders}</h2>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex space-x-4">
          <Link href="/restaurants" className="bg-orange-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-orange-700 transition">
            Order Food Now
          </Link>
          <Link href="/orders" className="bg-gray-100 text-gray-900 font-bold py-3 px-6 rounded-xl hover:bg-gray-200 transition">
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
