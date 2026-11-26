"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "../ui/Button";
import { userService, UserProfileRecord } from "@/services/user.service";
import { AxiosError } from "axios";

interface UserDetailModalProps {
  userId: string | null;
  initialUser: UserProfileRecord | null;
  onClose: () => void;
}

export function UserDetailModal({
  userId,
  initialUser,
  onClose,
}: UserDetailModalProps) {
  const [UserDetail, setUserDetail] = useState<UserProfileRecord | null>(
    initialUser,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setUserDetail(null);
      setError(null);
      return;
    }

    let active = true;
    setIsLoading(true);
    setError(null);
    setUserDetail(initialUser ?? null);

    async function fetchUserDetails() {
      try {
        const res = await userService.getUserById(userId!);
        if (active && res.data.user) {
          setUserDetail(res.data.user);
        }
      } catch (err) {
        if (!active) return;
        const msg = (err as AxiosError<{ message?: string | string[] }>)
          ?.response?.data?.message;
        setError(
          Array.isArray(msg)
            ? msg.join(", ")
            : msg || "Failed to load user details.",
        );
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void fetchUserDetails();
    return () => {
      active = false;
    };
  }, [userId, initialUser]);

  if (!userId) return null;

  const display = UserDetail ?? initialUser;
  const initial = (display?.name || display?.email || "U")
    .charAt(0)
    .toUpperCase();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-zinc-800 bg-[#111111] p-6 text-zinc-100 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <h2 className="text-base font-semibold text-white">User Details</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-8 w-8 rounded-full p-0 text-zinc-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
              {error}
            </div>
          )}

          {isLoading && !display ? (
            <p className="text-sm text-zinc-400">Loading user details...</p>
          ) : display ? (
            <>
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center text-base font-semibold text-zinc-200">
                  {display.avatarUrl ? (
                    <img
                      src={display.avatarUrl}
                      alt={display.name || display.email}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initial
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-white">
                    {display.name || "—"}
                  </p>
                  <p className="truncate text-sm text-zinc-400">
                    {display.email}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-xs">
                <div>
                  <dt className="text-zinc-500">User ID</dt>
                  <dd className="mt-0.5 truncate font-mono text-zinc-200">
                    {display.id}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Role</dt>
                  <dd className="mt-0.5 font-medium text-zinc-200">
                    {display.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Status</dt>
                  <dd className="mt-0.5 font-medium text-zinc-200">
                    {display.status ?? "ACTIVE"}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Email Verified</dt>
                  <dd className="mt-0.5 font-medium text-zinc-200">
                    {display.isEmailVerified === undefined
                      ? "—"
                      : display.isEmailVerified
                        ? "Verified"
                        : "Unverified"}
                  </dd>
                </div>
                {display.createdAt && (
                  <div>
                    <dt className="text-zinc-500">Created At</dt>
                    <dd className="mt-0.5 text-zinc-200">
                      {new Date(display.createdAt).toLocaleString()}
                    </dd>
                  </div>
                )}
              </dl>

              {display.memberships && display.memberships.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    Organizations
                  </p>
                  <ul className="space-y-1.5">
                    {display.memberships.map((m) => (
                      <li
                        key={m.organization.id}
                        className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-xs"
                      >
                        <span className="font-medium text-zinc-200">
                          {m.organization.name}
                        </span>
                        <span className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-300">
                          {m.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : null}

          <div className="flex justify-end pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              className="w-auto px-4 py-2 text-xs"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
