'use client';

import { useQuery, useMutation } from '@apollo/client';
import { GET_PAYMENT_METHODS, CHECKOUT_MUTATION, GET_ORDER, CREATE_ORDER_MUTATION } from '../../../../../graphql/queries';
import { useRouter, useParams } from 'next/navigation';
import { useCart } from '../../../../../context/CartContext';
import { useAuth } from '../../../../../context/AuthContext';
import { useState, useEffect } from 'react';
import { CreditCard, ArrowRight } from 'lucide-react';
import { Role } from '../../../../../types';

export default function CheckoutFlowPage() {
  const router = useRouter();
  const params = useParams();
  const { user, hasRole } = useAuth();
  const { items, totalAmount, restaurantId, clearCart } = useCart();
  
  // This page serves two purposes based on routing:
  // 1. /orders/checkout -> Creating a NEW order from Cart (All roles can do this, but MEMBERS stop here)
  // 2. /orders/[id]/checkout -> Paying for an EXISTING order (Only ADMIN/MANAGER)
  
  const isDirectCartCheckout = !params.id;
  const orderId = isDirectCartCheckout ? null : (Array.isArray(params.id) ? params.id[0] : params.id);

  const [createOrder, { loading: creating }] = useMutation(CREATE_ORDER_MUTATION);
  const [checkoutOrder, { loading: checkingOut }] = useMutation(CHECKOUT_MUTATION);
  
  const { data: paymentsData, loading: paymentsLoading } = useQuery(GET_PAYMENT_METHODS, {
    skip: !hasRole([Role.ADMIN, Role.MANAGER]) || isDirectCartCheckout,
  });

  const { data: orderData } = useQuery(GET_ORDER, {
    variables: { id: orderId },
    skip: !orderId,
  });

  const [selectedPayment, setSelectedPayment] = useState('');

  useEffect(() => {
    if (paymentsData?.paymentMethods?.length > 0) {
      const defaultMethod = paymentsData.paymentMethods.find((p: any) => p.isDefault);
      setSelectedPayment(defaultMethod?.id || paymentsData.paymentMethods[0].id);
    }
  }, [paymentsData]);

  // Protect route logic
  if (!user) return null;
  if (!isDirectCartCheckout && hasRole([Role.MEMBER])) {
    router.push('/orders');
    return null;
  }

  const handlePlaceOrder = async () => {
    if (!restaurantId || items.length === 0) return;
    try {
      const orderItems = items.map(item => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
      }));
      
      const { data } = await createOrder({
        variables: { input: { restaurantId, items: orderItems } }
      });
      
      clearCart();
      alert('Order placed successfully!');
      
      if (hasRole([Role.MEMBER])) {
        router.push('/orders'); // Members can't pay
      } else {
        router.push(`/orders/${data.createOrder.id}/checkout`); // Admins/Managers proceed to payment
      }
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handlePay = async () => {
    if (!orderId || !selectedPayment) return alert('Select a payment method');
    try {
      await checkoutOrder({
        variables: { input: { orderId, paymentMethodId: selectedPayment } }
      });
      alert('Payment successful!');
      router.push('/orders');
    } catch (err) {
      alert((err as Error).message);
    }
  };

  if (isDirectCartCheckout) {
    if (items.length === 0) {
      return <div className="text-center py-20">Your cart is empty.</div>;
    }
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Confirm Your Order</h1>
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <div className="space-y-4 mb-6">
            {items.map(item => (
              <div key={item.menuItemId} className="flex justify-between font-medium">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between font-black text-xl mb-8">
            <span>Total</span>
            <span className="text-orange-600">${totalAmount.toFixed(2)}</span>
          </div>
          <button 
            onClick={handlePlaceOrder} disabled={creating}
            className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-orange-700 transition"
          >
            {creating ? 'Placing Order...' : (hasRole([Role.MEMBER]) ? 'Place Order (Pending)' : 'Place Order & Continue to Payment')}
          </button>
        </div>
      </div>
    );
  }

  // Payment flow
  if (paymentsLoading || !orderData) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout & Payment</h1>
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-xl font-bold">Amount Due</h2>
          <span className="text-2xl font-black text-orange-600">${orderData.order.totalAmount.toFixed(2)}</span>
        </div>
        
        <h3 className="font-bold text-gray-900 mb-4">Select Payment Method</h3>
        <div className="space-y-3">
          {paymentsData?.paymentMethods?.map((method: any) => (
            <label key={method.id} className={`flex items-center p-4 border rounded-2xl cursor-pointer transition ${selectedPayment === method.id ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500' : 'border-gray-200 hover:bg-gray-50'}`}>
              <input 
                type="radio" name="payment" value={method.id} 
                checked={selectedPayment === method.id} onChange={(e) => setSelectedPayment(e.target.value)}
                className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500"
              />
              <CreditCard className="w-6 h-6 text-gray-400 mx-4" />
              <div className="flex-1">
                <p className="font-bold text-gray-900">{method.type.replace('_', ' ')}</p>
                <p className="text-sm text-gray-500 font-mono">ending in {method.last4}</p>
              </div>
            </label>
          ))}
          {(!paymentsData?.paymentMethods || paymentsData.paymentMethods.length === 0) && (
            <p className="text-red-500 text-sm">No payment methods found. Please ask an Admin to add one.</p>
          )}
        </div>
        
        <button 
          onClick={handlePay} disabled={checkingOut || !selectedPayment}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition mt-8 flex justify-center items-center disabled:opacity-50"
        >
          Pay Now <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );
}
