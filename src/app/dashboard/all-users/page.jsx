'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import AllUsersTable from '@/components/dashboard/AllUsersTable';

export default function Page() {
  const router = useRouter();
  const { user } = useAuth();
  const isAdmin = (user?.role || '').toLowerCase() === 'admin';

  useEffect(() => {
    if (user && !isAdmin) {
      router.replace('/dashboard');
    }
  }, [user, isAdmin, router]);

  if (!isAdmin) return null;

  return <AllUsersTable />;
}
