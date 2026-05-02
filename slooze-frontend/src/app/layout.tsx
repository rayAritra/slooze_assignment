import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ApolloProvider } from '@apollo/client';
import { client } from '../lib/apollo-client';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import Providers from './Providers'; // Client component wrapper for providers

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Slooze',
  description: 'Role-based food ordering platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
