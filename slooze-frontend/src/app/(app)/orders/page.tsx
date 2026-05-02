'use client';

import { useQuery, useMutation } from '@apollo/client';
import { GET_MY_ORDERS, CANCEL_ORDER_MUTATION } from '../../../graphql/queries';
import { useAuth } from '../../../context/AuthContext';
import { CheckCircle, XCircle, Clock, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const { user } = useAuth();
  const { data, loading, error } = useQuery(GET_MY_ORDERS, { skip: !user, fetchPolicy: 'network-only' });
  const [cancelOrder] = useMutation(CANCEL_ORDER_MUTATION, {
    refetchQueries: [{ query: GET_MY_ORDERS }],
  });

  if (!user) return null;
  if (loading) return <div className="text-center py-20 text-gray-500">Loading orders...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error.message}</div>;

  const handleCancel = async (orderId: string) => {
    if (confirm('Are you sure you want to cancel this order?')) {
      try {
        await cancelOrder({ variables: { orderId } });
        alert('Order cancelled successfully.');
      } catch (err) {
        alert((err as Error).message);
      }
    }
  };

  const canManageOrders = user.role === 'ADMIN' || user.role === 'MANAGER';

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">My Orders</h1>
      
      {data?.myOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
          <p className="text-gray-500 text-lg">You haven't placed any orders yet.</p>
          <Link href="/restaurants" className="mt-4 inline-block bg-orange-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-orange-700 transition">
            Browse Restaurants
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {data?.myOrders.map((order: any) => (
            <div key={order.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{order.restaurant.name}</h2>
                  <p className="text-gray-500 text-sm mt-1 font-medium">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center">
                  <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest
                    ${order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : ''}
                    ${order.status === 'CONFIRMED' ? 'bg-blue-100 text-blue-800' : ''}
                    ${order.status === 'PAID' ? 'bg-green-100 text-green-800' : ''}
                    ${order.status === 'CANCELLED' ? 'bg-red-100 text-red-800' : ''}
                  `}>
                    {order.status === 'PENDING' && <Clock className="w-3 h-3 mr-1.5" />}
                    {order.status === 'CONFIRMED' && <CheckCircle className="w-3 h-3 mr-1.5" />}
                    {order.status === 'PAID' && <CreditCard className="w-3 h-3 mr-1.5" />}
                    {order.status === 'CANCELLED' && <XCircle className="w-3 h-3 mr-1.5" />}
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 mb-6">
                {order.items.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm py-2 border-b border-gray-200 last:border-0 font-medium">
                    <span className="text-gray-700">{item.quantity} × {item.menuItem.name}</span>
                    <span className="text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between mt-4 pt-4 border-t border-gray-300">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-black text-orange-600 text-lg">${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <Link 
                  href={`/orders/${order.id}`}
                  className="flex-1 bg-gray-100 text-gray-900 font-bold py-3 text-center rounded-xl hover:bg-gray-200 transition"
                >
                  View Details
                </Link>
                {canManageOrders && (order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                  <button 
                    onClick={() => handleCancel(order.id)}
                    className="flex-1 bg-red-50 text-red-600 font-bold py-3 rounded-xl hover:bg-red-100 transition"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
