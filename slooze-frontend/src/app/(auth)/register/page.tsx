'use client';

import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { REGISTER_MUTATION } from '../../../graphql/queries';
import { setToken } from '../../../lib/auth';
import { Role, Country } from '../../../types';
import Link from 'next/link';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>(Role.MEMBER);
  const [country, setCountry] = useState<Country>(Country.INDIA);
  
  const [registerUser, { loading, error }] = useMutation(REGISTER_MUTATION);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await registerUser({ 
        variables: { input: { email, password, name, role, country } } 
      });
      if (data?.register?.token) {
        setToken(data.register.token);
        window.location.href = '/dashboard';
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
        <h1 className="text-3xl font-black mb-2 text-center text-gray-900 tracking-tight">Create Account</h1>
        <p className="text-center text-gray-500 mb-8">Join Slooze today</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" required value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select 
                value={role} onChange={(e) => setRole(e.target.value as Role)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
              >
                <option value={Role.MEMBER}>Member</option>
                <option value={Role.MANAGER}>Manager</option>
                <option value={Role.ADMIN}>Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <select 
                value={country} onChange={(e) => setCountry(e.target.value as Country)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
              >
                <option value={Country.INDIA}>India</option>
                <option value={Country.AMERICA}>America</option>
              </select>
            </div>
          </div>
          
          {error && <p className="text-red-500 text-sm font-medium text-center">{error.message}</p>}
          
          <button 
            type="submit" disabled={loading}
            className="w-full bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-700 transition shadow-md disabled:opacity-70 mt-2"
          >
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link href="/login" className="text-orange-600 font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
