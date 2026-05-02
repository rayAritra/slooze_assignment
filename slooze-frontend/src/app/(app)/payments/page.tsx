'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_PAYMENT_METHODS, DELETE_PAYMENT_METHOD_MUTATION } from '../../../graphql/queries';
import { useAuth } from '../../../context/AuthContext';
import { Role } from '../../../types';
import { CreditCard, Plus, Trash2, Star } from 'lucide-react';
import RoleGuard from '../../../components/RoleGuard';
import AddPaymentModal from '../../../components/AddPaymentModal';

export default function PaymentsPage() {
  const { data, loading, error } = useQuery(GET_PAYMENT_METHODS);
  const [deletePayment] = useMutation(DELETE_PAYMENT_METHOD_MUTATION, {
    refetchQueries: [{ query: GET_PAYMENT_METHODS }],
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async (id: string) => {
    if (confirm('Delete this payment method?')) {
      try {
        await deletePayment({ variables: { id } });
      } catch (err) {
        alert((err as Error).message);
      }
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error.message}</div>;

  return (
    <RoleGuard roles={[Role.ADMIN]} redirect="/dashboard">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Payment Methods</h1>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-orange-100 text-orange-600 font-bold py-2 px-4 rounded-xl hover:bg-orange-200 transition flex items-center shadow-sm"
          >
            <Plus className="w-5 h-5 mr-1" /> Add New
          </button>
        </div>

        <div className="space-y-4">
          {data?.paymentMethods?.map((method: any) => (
            <div key={method.id} className={`bg-white p-6 rounded-3xl shadow-sm border ${method.isDefault ? 'border-orange-400 ring-1 ring-orange-400' : 'border-gray-100'} flex justify-between items-center transition`}>
              <div className="flex items-center space-x-6">
                <div className="bg-gray-50 p-4 rounded-2xl text-gray-400">
                  <CreditCard className="w-8 h-8" />
                </div>
                <div>
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="font-bold text-gray-900 uppercase tracking-wide">{method.type.replace('_', ' ')}</h3>
                    {method.isDefault && (
                      <span className="flex items-center text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
                        <Star className="w-3 h-3 mr-1 fill-current" /> Default
                      </span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm font-mono tracking-widest">•••• •••• •••• {method.last4}</p>
                  <p className="text-gray-400 text-xs mt-1 uppercase">{method.holderName}</p>
                </div>
              </div>
              <button onClick={() => handleDelete(method.id)} className="text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 p-3 rounded-full transition">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
          {(!data?.paymentMethods || data.paymentMethods.length === 0) && (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 text-gray-500 shadow-sm">
              <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-20" />
              No payment methods found. Add one to checkout orders.
            </div>
          )}
        </div>
      </div>

      <AddPaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </RoleGuard>
  );
}
