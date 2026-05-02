'use client';

import { useQuery, useMutation } from '@apollo/client';
import { GET_ORDER, CANCEL_ORDER_MUTATION } from '../../../../graphql/queries';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import Link from 'next/link';
import { ArrowLeft, Info } from 'lucide-react';
import RoleGuard from '../../../../components/RoleGuard';
import { Role } from '../../../../types';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  
  const { data, loading, error } = useQuery(GET_ORDER, {
    variables: { id },
    skip: !id,
  });

  const [cancelOrder] = useMutation(CANCEL_ORDER_MUTATION, {
    refetchQueries: [{ query: GET_ORDER, variables: { id } }],
  });

  if (loading) return <div className="text-center py-20">Loading order...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error.message}</div>;
  if (!data?.order) return <div className="text-center py-20">Order not found</div>;

  const order = data.order;
  const isMember = user?.role === Role.MEMBER;
  const canCheckout = order.status === 'PENDING' || order.status === 'CONFIRMED';

  const handleCancel = async () => {
    if (confirm('Are you sure you want to cancel this order?')) {
      try {
        await cancelOrder({ variables: { orderId: id } });
        alert('Order cancelled.');
      } catch (err) {
        alert((err as Error).message);
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/orders" className="inline-flex items-center text-gray-500 hover:text-orange-600 transition mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Orders
      </Link>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-black text-gray-900 mb-1">Order #{order.id.slice(-6).toUpperCase()}</h1>
            <p className="text-gray-500 font-medium">from {order.restaurant.name}</p>
          </div>
          <div className="text-right">
            <span className="bg-gray-100 text-gray-800 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
              {order.status}
            </span>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {order.items.map((item: any, i: number) => (
            <div key={i} className="flex justify-between items-center py-2">
              <div className="font-medium text-gray-900">
                <span className="text-gray-500 mr-2">{item.quantity}x</span>
                {item.menuItem.name}
              </div>
              <div className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 rounded-2xl p-6 flex justify-between items-center mb-8 border border-orange-100">
          <span className="font-bold text-orange-900">Total Amount</span>
          <span className="text-3xl font-black text-orange-600">${order.totalAmount.toFixed(2)}</span>
        </div>

        <div className="flex flex-col space-y-3">
          {canCheckout && (
            <>
              {isMember ? (
                <div className="bg-blue-50 border border-blue-100 text-blue-800 p-4 rounded-xl flex items-start text-sm">
                  <Info className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                  <p><b>Checkout not available for your role.</b><br/>As a Member, you must wait for a Manager or Admin to process your payment for this order.</p>
                </div>
              ) : (
                <Link 
                  href={`/orders/${order.id}/checkout`}
                  className="w-full bg-orange-600 text-white font-bold py-4 text-center rounded-xl hover:bg-orange-700 transition shadow-md"
                >
                  Proceed to Checkout
                </Link>
              )}
            </>
          )}

          {!isMember && (order.status === 'PENDING' || order.status === 'CONFIRMED') && (
            <button 
              onClick={handleCancel}
              className="w-full bg-gray-100 text-red-600 font-bold py-4 rounded-xl hover:bg-red-50 transition"
            >
              Cancel Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
