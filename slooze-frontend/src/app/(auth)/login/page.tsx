'use client';

import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { LOGIN_MUTATION } from '../../../graphql/queries';
import { setToken } from '../../../lib/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [login, { loading, error }] = useMutation(LOGIN_MUTATION);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await login({ variables: { email, password } });
      if (data?.login?.token) {
        setToken(data.login.token);
        window.location.href = '/dashboard';
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
        <h1 className="text-3xl font-black mb-2 text-center text-gray-900 tracking-tight">Slooze</h1>
        <p className="text-center text-gray-500 mb-8">Sign in to your account</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
              placeholder="admin_india@slooze.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 bg-gray-50 focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          
          {error && <p className="text-red-500 text-sm font-medium text-center">{error.message}</p>}
          
          <button 
            type="submit" disabled={loading}
            className="w-full bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-700 transition shadow-md disabled:opacity-70"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account? <Link href="/register" className="text-orange-600 font-bold hover:underline">Register</Link>
        </p>

        <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-gray-500 text-center">
          <p className="mb-2 font-bold">Demo Accounts (password: password123):</p>
          <div className="grid grid-cols-2 gap-2 text-left px-4">
            <div>
              <b>INDIA</b><br/>
              admin_india@slooze.com<br/>
              manager_india@slooze.com<br/>
              member_india@slooze.com
            </div>
            <div>
              <b>AMERICA</b><br/>
              admin_america@slooze.com<br/>
              manager_america@slooze.com<br/>
              member_america@slooze.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
