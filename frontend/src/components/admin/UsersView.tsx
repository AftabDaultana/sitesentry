"use client";

import { useCallback, useEffect, useState } from "react";
import { UsersTable } from "./UsersTable";
import { UserDetailModal } from "./UserDetailModal";
import { userService, UserProfileRecord } from "@/services/user.service";
import { UserStatus } from "@/types/auth";
import { AxiosError } from "axios";

const PAGE_LIMIT = 10;

export function UsersView() {
  const [users, setUsers] = useState<UserProfileRecord[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserProfileRecord | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async (targetPage: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await userService.getAllUsers({
        page: targetPage,
        limit: PAGE_LIMIT,
      });
      setUsers(res.data.users);
      setPage(res.data.pagination.page);
      setTotalPages(res.data.pagination.totalPages);
      setTotal(res.data.pagination.total);
    } catch (err) {
      const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
        ?.data?.message;
      setError(
        Array.isArray(msg) ? msg.join(", ") : msg || "Failed to load users.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUsers(page);
  }, [fetchUsers, page]);

  const handleStatusChange = async (
    userId: string,
    _nextStatus: UserStatus,
  ) => {
    setUpdatingUserId(userId);
    setError(null);

    try {
      await userService.toggleUserStatus(userId);
      await fetchUsers(page);
    } catch (err) {
      const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
        ?.data?.message;
      setError(
        Array.isArray(msg)
          ? msg.join(", ")
          : msg || "Failed to update user status.",
      );
    } finally {
      setUpdatingUserId(null);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}

      <UsersTable
        users={users}
        page={page}
        totalPages={totalPages}
        total={total}
        isLoading={isLoading}
        updatingUserId={updatingUserId}
        onPageChange={(nextPage) => setPage(nextPage)}
        onSelectUser={(u) => setSelectedUser(u)}
        onStatusChange={handleStatusChange}
      />

      <UserDetailModal
        userId={selectedUser?.id ?? null}
        initialUser={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
}
