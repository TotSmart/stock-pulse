'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp } from 'lucide-react';

/**
 * Root Landing Page
 * 
 * Redirects to login page as the entry point of the application.
 */
export default function RootPage() {
  const router = useRouter();
  
  useEffect(() => {
    // Redirect to login page
    const timer = setTimeout(() => {
      router.push('/auth/login');
    }, 100);
    
    return () => clearTimeout(timer);
  }, [router]);
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="flex justify-center items-center mb-4">
          <div className="flex justify-center items-center w-16 h-16 bg-blue-600 rounded-lg">
            <TrendingUp className="w-10 h-10 text-white" />
          </div>
        </div>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting to login...</p>
      </div>
    </div>
  );
}
