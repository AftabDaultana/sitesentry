"use client";

import { UsersView } from "@/components/admin/UsersView";
import { useAuth } from "@/hooks/useAuth";

export default function AdminUsersPage() {
  const { user, isLoading } = useAuth();

  return (
    <>
      {isLoading ? (
        <p className="text-sm text-zinc-400">Checking permissions...</p>
      ) : user?.role !== "ADMIN" ? (
        <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-6 text-sm text-red-300">
          Access denied. Administrator privileges are required to view users.
        </div>
      ) : (
        <UsersView />
      )}
    </>
  );
}
