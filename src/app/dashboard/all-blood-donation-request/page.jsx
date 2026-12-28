'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DonationRequestsPage from '@/components/dashboard/DonationRequestsPage';

export default function Page() {
  const router = useRouter();
  const { user } = useAuth();
  const normalizedRole = (user?.role || '').toLowerCase();
  const isAuthorized = normalizedRole === 'admin' || normalizedRole === 'volunteer';

  useEffect(() => {
    if (user && !isAuthorized) {
      router.replace('/dashboard');
    }
  }, [user, isAuthorized, router]);

  if (!isAuthorized) return null;

  return <DonationRequestsPage role={user.role} />;
}
