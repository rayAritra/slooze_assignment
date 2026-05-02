'use client';

import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_PAYMENT_METHOD_MUTATION, GET_PAYMENT_METHODS } from '../graphql/queries';
import { PaymentType } from '../types';
import { X } from 'lucide-react';

export default function AddPaymentModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [type, setType] = useState<PaymentType>(PaymentType.CREDIT_CARD);
  const [last4, setLast4] = useState('');
  const [holderName, setHolderName] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  const [addPayment, { loading, error }] = useMutation(ADD_PAYMENT_METHOD_MUTATION, {
    refetchQueries: [{ query: GET_PAYMENT_METHODS }],
    onCompleted: () => {
      onClose();
      setLast4('');
      setHolderName('');
    }
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addPayment({
      variables: {
        input: { type, last4, holderName, isDefault }
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Add Payment Method</h2>
        
        {error && <p className="text-red-500 text-sm mb-4">{error.message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select 
              value={type} onChange={(e) => setType(e.target.value as PaymentType)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            >
              {Object.values(PaymentType).map(t => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
            <input 
              required value={holderName} onChange={(e) => setHolderName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last 4 Digits</label>
            <input 
              required maxLength={4} minLength={4} value={last4} onChange={(e) => setLast4(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
          </div>
          <div className="flex items-center">
            <input 
              type="checkbox" checked={isDefault} onChange={(e) => setIsDefault(e.target.checked)}
              className="w-4 h-4 text-orange-600 rounded"
            />
            <label className="ml-2 text-sm font-medium text-gray-700">Set as default</label>
          </div>
          
          <button 
            type="submit" disabled={loading}
            className="w-full bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-700 transition mt-4"
          >
            {loading ? 'Saving...' : 'Save Payment Method'}
          </button>
        </form>
      </div>
    </div>
  );
}
