'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/contexts/AuthContext';
import Link from 'next/link';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 px-4">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div>
          <h1 className="text-6xl font-bold text-zinc-900 dark:text-white mb-4">
            Upsync
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400">
            Modern authentication and user management
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-3 text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="px-8 py-3 text-lg font-medium text-blue-600 dark:text-blue-400 bg-white dark:bg-zinc-800 border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Create account
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Secure Authentication
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              JWT-based authentication with automatic token refresh
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              User Management
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Complete user profile and account management
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Modern Stack
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
