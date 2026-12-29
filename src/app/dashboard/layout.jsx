'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authClient } from '@/lib/auth-client';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function Layout({ children }) {
      const router = useRouter();
      const { user, loading } = useAuth();

      useEffect(() => {
            if (!loading && !user) {
                  router.push('/login');
            }
      }, [loading, user, router]);

      if (loading || !user) {
            return (
                  <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)]">
                        <div className="w-8 h-8 border-2 border-[var(--border-subtle)] border-t-[#650D1B] dark:border-t-[#C5A46D] rounded-full animate-spin" />
                  </div>
            );
      }

      const handleLogout = async () => {
            await authClient.signOut();
            router.push('/login');
      };

      // user is guaranteed non-null below this point (AuthProvider lives in the
      // root layout), so every page under /dashboard can safely read user.email etc.
      return (
            <DashboardLayout
                  role={user.role}
                  userName={user.name}
                  userAvatar={user.avatar || user.image || user.avatarUrl}
                  onLogout={handleLogout}
            >
                  {children}
            </DashboardLayout>
      );
}
