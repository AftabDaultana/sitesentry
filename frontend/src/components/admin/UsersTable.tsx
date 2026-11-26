"use client";

import { ChangeEvent } from "react";
import { Pagination } from "../ui/Pagination";
import { UserProfileRecord } from "@/services/user.service";
import { UserStatus } from "@/types/auth";

interface UsersTableProps {
  users: UserProfileRecord[];
  page: number;
  totalPages?: number;
  total?: number;
  isLoading?: boolean;
  updatingUserId: string | null;
  onPageChange: (nextPage: number) => void;
  onSelectUser: (user: UserProfileRecord) => void;
  onStatusChange: (userId: string, nextStatus: UserStatus) => void;
}

export function UsersTable({
  users,
  page,
  totalPages,
  total,
  isLoading,
  updatingUserId,
  onPageChange,
  onSelectUser,
  onStatusChange,
}: UsersTableProps) {
  const handleStatusSelect = (
    e: ChangeEvent<HTMLSelectElement>,
    userId: string,
  ) => {
    e.stopPropagation();
    onStatusChange(userId, e.target.value as UserStatus);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#111111]">
        <table className="w-full text-left text-sm text-zinc-300">
          <thead className="border-b border-zinc-800 bg-zinc-900/60 text-xs uppercase text-zinc-400">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-zinc-400">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-zinc-400">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => {
                const currentStatus: UserStatus =
                  u.status === "INACTIVE" ? "INACTIVE" : "ACTIVE";
                const initial = (u.name || u.email || "U")
                  .charAt(0)
                  .toUpperCase();

                return (
                  <tr
                    key={u.id}
                    onClick={() => onSelectUser(u)}
                    className="cursor-pointer hover:bg-zinc-900/70 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-200">
                          {u.avatarUrl ? (
                            <img
                              src={u.avatarUrl}
                              alt={u.name || u.email}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            initial
                          )}
                        </div>
                        <span className="font-medium text-white">
                          {u.name || "—"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{u.email}</td>
                    <td className="px-4 py-3">{u.role}</td>
                    <td
                      className="px-4 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <select
                        aria-label={`Status for ${u.email}`}
                        title={
                          u.role === "ADMIN"
                            ? "Admin user status cannot be changed"
                            : undefined
                        }
                        value={currentStatus}
                        disabled={updatingUserId === u.id || u.role === "ADMIN"}
                        onChange={(e) => handleStatusSelect(e, u.id)}
                        className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages ?? 1}
        total={total}
        isLoading={isLoading}
        onPageChange={onPageChange}
      />
    </div>
  );
}
