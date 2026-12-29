'use client';

import DashboardSidebar from './DashboardSidebar';

export default function DashboardLayout({ role = 'donor', userName, userAvatar, onLogout, children }) {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <DashboardSidebar role={role} userName={userName} userAvatar={userAvatar} onLogout={onLogout} />

      <main className="relative lg:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">{children}</div>
      </main>
    </div>
  );
}
