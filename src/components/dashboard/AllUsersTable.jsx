'use client';

import { useEffect, useMemo, useState } from 'react';
import { MoreVertical, ShieldCheck, UserCog, Ban, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import PaginationControls from './PaginationControls';

const PAGE_SIZE = 10;

function ActionMenu({ user, onAction }) {
  const [open, setOpen] = useState(false);

  const items = [
    user.status === 'Active'
      ? { key: 'block', label: 'Block User', icon: Ban, danger: true }
      : { key: 'unblock', label: 'Unblock User', icon: CheckCircle2, danger: false },
    user.role !== 'volunteer' && user.role !== 'admin'
      ? { key: 'make-volunteer', label: 'Make Volunteer', icon: UserCog, danger: false }
      : null,
    user.role !== 'admin' ? { key: 'make-admin', label: 'Make Admin', icon: ShieldCheck, danger: false } : null,
  ].filter(Boolean);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[var(--text-primary)] transition-colors"
      >
        <MoreVertical size={15} />
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-1.5 w-48 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onAction(item.key);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm transition-colors ${
                  item.danger
                    ? 'text-[#A6192E] dark:text-rose-300 hover:bg-[var(--bg-accent-soft)]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]'
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AllUsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const loadUsers = async (status = statusFilter) => {
    setLoading(true);
    try {
      const params = status !== 'all' ? `?status=${status}` : '';
      const res = await fetch(`/api/users${params}`);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('Failed to load users:', e);
      toast.error('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const totalPages = Math.max(1, Math.ceil(users.length / PAGE_SIZE));
  const pageItems = useMemo(() => users.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [users, page]);

  const handleAction = async (id, key) => {
    const patch =
      key === 'block'
        ? { status: 'Blocked' }
        : key === 'unblock'
          ? { status: 'Active' }
          : key === 'make-volunteer'
            ? { role: 'volunteer' }
            : { role: 'admin' };

    // optimistic update
    setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, ...patch } : u)));

    try {
      const res = await fetch(`/api/users/${id}/admin`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        let message = `Update failed (${res.status})`;
        try {
          const data = await res.json();
          message = data?.message || message;
        } catch {
          message = res.statusText || message;
        }
        throw new Error(message);
      }
      toast.success('User updated.');
    } catch (e) {
      console.error(e);
      toast.error(e.message || 'Failed to update user. Reverting.');
      loadUsers();
    }
  };

  return (
    <div className="space-y-6 animate-reveal">
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
          Administration
        </p>
        <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--text-primary)]">All Users</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Manage donor, volunteer, and admin accounts.</p>
      </div>

      <div className="flex gap-2">
        {['all', 'active', 'blocked'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${
              statusFilter === s
                ? 'bg-[#650D1B] text-[#FAF8F3]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[var(--text-primary)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[var(--text-muted)]">
          Loading users…
        </div>
      ) : pageItems.length === 0 ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[var(--text-secondary)]">
          No users found.
        </div>
      ) : (
        <>
          <div className="editorial-panel overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    <th className="px-5 py-3.5 font-semibold">User</th>
                    <th className="px-5 py-3.5 font-semibold">Email</th>
                    <th className="px-5 py-3.5 font-semibold">Role</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {pageItems.map((u) => (
                    <tr key={u._id} className="hover:bg-[var(--bg-canvas)] transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 shrink-0 rounded-full overflow-hidden bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                            {u.avatar || u.image || u.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={u.avatar || u.image || u.avatarUrl} alt={u.name} className="h-full w-full object-cover" />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-[#650D1B] dark:text-[#C5A46D]">
                                {u.name?.[0]?.toUpperCase() || '?'}
                              </div>
                            )}
                          </div>
                          <span className="font-medium text-[var(--text-primary)] whitespace-nowrap">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[var(--text-secondary)] whitespace-nowrap">{u.email}</td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-xs font-medium capitalize text-[var(--text-primary)]">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                            u.status === 'Active'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-700/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-500/25'
                              : 'bg-[var(--bg-accent-soft)] text-[#A6192E] dark:text-rose-300 border-[#A6192E]/25'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {u.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <ActionMenu user={u} onAction={(key) => handleAction(u._id, key)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <PaginationControls page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}