"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { Eye, Power, RotateCcw, Users } from "lucide-react";
import { Button } from "../ui/Button";
import { Pagination } from "../ui/Pagination";
import { useAuth } from "@/hooks/useAuth";
import { organizationService } from "@/services/organization.service";
import type { OrganizationSummary } from "@/types/organization";

const PAGE_LIMIT = 10;

function extractAxiosError(err: unknown, fallback: string): string {
  const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
    ?.data?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  return msg || fallback;
}

export function OrganizationsView() {
  const router = useRouter();
  const { user } = useAuth();
  const isSystemAdmin = user?.role === "ADMIN";

  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [actionOrgId, setActionOrgId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && !isSystemAdmin) {
      router.replace("/dashboard/my-organization");
    }
  }, [isSystemAdmin, router, user]);

  const loadData = useCallback(
    async (targetPage: number) => {
      if (!isSystemAdmin) return;

      setIsLoading(true);
      setError(null);

      try {
        const listRes = await organizationService.findAllForAdmin({
          page: targetPage,
          limit: PAGE_LIMIT,
        });

        setOrganizations(listRes.data.organizations);
        setPage(listRes.data.pagination.page);
        setTotalPages(listRes.data.pagination.totalPages);
        setTotal(listRes.data.pagination.total);
      } catch (err) {
        setError(extractAxiosError(err, "Failed to load organizations."));
      } finally {
        setIsLoading(false);
      }
    },
    [isSystemAdmin],
  );

  useEffect(() => {
    void loadData(page);
  }, [loadData, page]);

  const handleToggleStatus = async (org: OrganizationSummary) => {
    const isCurrentlyActive = org.status === "ACTIVE";

    if (
      isCurrentlyActive &&
      !window.confirm(
        `Deactivate "${org.name}"? Members will lose active workspace access until it is reactivated.`,
      )
    ) {
      return;
    }

    setActionOrgId(org.id);
    setError(null);

    try {
      await organizationService.toggleStatus(org.id);
      await loadData(page);
    } catch (err) {
      setError(
        extractAxiosError(
          err,
          isCurrentlyActive
            ? "Failed to deactivate organization."
            : "Failed to reactivate organization.",
        ),
      );
    } finally {
      setActionOrgId(null);
    }
  };

  if (user && !isSystemAdmin) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-zinc-100">Organizations</h2>
        <p className="text-sm text-zinc-400">
          View, deactivate, and reactivate organizations across the platform.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111111]">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-zinc-400">
            Loading organizations...
          </div>
        ) : organizations.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-400">
            No organizations found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 bg-zinc-900/60 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Organization</th>
                  <th className="px-4 py-3 font-medium">Members</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {organizations.map((org) => {
                  const isBusy = actionOrgId === org.id;
                  const isAnyBusy = actionOrgId !== null;
                  const isActive = org.status === "ACTIVE";

                  return (
                    <tr
                      key={org.id}
                      className="hover:bg-zinc-900/40 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-zinc-100">
                          {org.name}
                        </div>
                        <div className="text-xs text-zinc-500">/{org.slug}</div>
                      </td>

                      <td className="px-4 py-3.5 text-zinc-300">
                        <span className="inline-flex items-center gap-1.5 text-xs">
                          <Users size={14} className="text-zinc-500" />
                          {org.memberCount}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            isActive
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : "bg-zinc-700/40 text-zinc-400 border border-zinc-700"
                          }`}
                        >
                          {org.status}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <div className="w-fit">
                            <Button
                              type="button"
                              variant={isActive ? "outline" : "primary"}
                              isLoading={isBusy}
                              disabled={isAnyBusy && !isBusy}
                              onClick={() => void handleToggleStatus(org)}
                              className="gap-1.5 px-3 py-1.5 text-xs"
                            >
                              {isActive ? (
                                <>
                                  <Power size={13} />
                                  Deactivate
                                </>
                              ) : (
                                <>
                                  <RotateCcw size={13} />
                                  Reactivate
                                </>
                              )}
                            </Button>
                          </div>

                          <Link href={`/dashboard/organizations/${org.id}`}>
                            <div className="w-fit">
                              <Button
                                type="button"
                                variant="secondary"
                                className="gap-1.5 px-3 py-1.5 text-xs"
                              >
                                <Eye size={13} />
                                View
                              </Button>
                            </div>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-zinc-800 px-4 py-3">
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            isLoading={isLoading}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </div>
      </div>
    </div>
  );
}
