"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AxiosError } from "axios";
import { Building2, Plus, Users } from "lucide-react";
import { Button } from "../ui/Button";
import { Pagination } from "../ui/Pagination";
import { CreateOrganizationModal } from "./CreateOrganizationModal";
import { organizationService } from "@/services/organization.service";
import type {
  MyMembershipResponse,
  OrganizationSummary,
} from "@/types/organization";

const PAGE_LIMIT = 10;

function extractAxiosError(err: unknown, fallback: string): string {
  const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
    ?.data?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  return msg || fallback;
}

export function OrganizationsView() {
  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [myMembership, setMyMembership] =
    useState<MyMembershipResponse["membership"]>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [actionOrgId, setActionOrgId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasBlockingMembership =
    myMembership?.status === "ACCEPTED" || myMembership?.status === "PENDING";

  const loadData = useCallback(async (targetPage: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const [listRes, meRes] = await Promise.all([
        organizationService.findAll({ page: targetPage, limit: PAGE_LIMIT }),
        organizationService.getMyMembership(),
      ]);

      setOrganizations(listRes.data.organizations);
      setPage(listRes.data.pagination.page);
      setTotalPages(listRes.data.pagination.totalPages);
      setTotal(listRes.data.pagination.total);
      setMyMembership(meRes.data.membership ?? null);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to load organizations."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData(page);
  }, [loadData, page]);

  const handleJoin = async (orgId: string) => {
    if (hasBlockingMembership) return;

    setActionOrgId(orgId);
    setError(null);

    try {
      await organizationService.requestToJoin(orgId);
      await loadData(page);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to send join request."));
    } finally {
      setActionOrgId(null);
    }
  };

  const handleLeaveOrCancel = async (orgId: string) => {
    setActionOrgId(orgId);
    setError(null);

    try {
      await organizationService.leaveOrganization(orgId);
      await loadData(page);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to update membership."));
    } finally {
      setActionOrgId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Organizations</h2>
          <p className="text-sm text-zinc-400">
            {hasBlockingMembership
              ? "Manage your current organization membership or browse active organizations."
              : "Browse active organizations to request membership, or create a new workspace."}
          </p>
        </div>

        {!isLoading && !hasBlockingMembership && (
          <div className="w-fit">
            <Button
              type="button"
              variant="gradient"
              onClick={() => setIsCreateOpen(true)}
              className="gap-1.5 px-3 py-1.5 text-xs"
            >
              <Plus size={14} />
              New Organization
            </Button>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}

      {myMembership && (
        <div className="rounded-xl border border-zinc-800 bg-[#111111] p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg border border-zinc-700 bg-zinc-900 flex items-center justify-center text-purple-400">
              <Building2 size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-zinc-100">
                  {myMembership.organization.name}
                </span>
                <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                  {myMembership.role}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    myMembership.status === "ACCEPTED"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : myMembership.status === "PENDING"
                        ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        : "bg-red-500/15 text-red-400 border border-red-500/30"
                  }`}
                >
                  {myMembership.status}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                /{myMembership.organization.slug}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {myMembership.status === "ACCEPTED" && (
              <Link
                href={`/dashboard/organizations/${myMembership.organization.id}`}
              >
                <Button
                  type="button"
                  variant="secondary"
                  className="w-auto text-xs"
                >
                  Open Workspace
                </Button>
              </Link>
            )}
            {myMembership.status === "PENDING" && (
              <Button
                type="button"
                variant="outline"
                isLoading={actionOrgId === myMembership.organization.id}
                onClick={() =>
                  void handleLeaveOrCancel(myMembership.organization.id)
                }
                className="w-auto text-xs"
              >
                Cancel Request
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111111]">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-zinc-400">
            Loading organizations...
          </div>
        ) : organizations.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-400">
            No active organizations found. Create the first one to get started.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 bg-zinc-900/60 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Organization</th>
                  <th className="px-4 py-3 font-medium">Members</th>
                  <th className="px-4 py-3 font-medium">Your Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {organizations.map((org) => {
                  const membership = org.currentUserMembership;
                  const isBusy = actionOrgId === org.id;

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
                        {membership ? (
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              membership.status === "ACCEPTED"
                                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                                : membership.status === "PENDING"
                                  ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                                  : "bg-red-500/15 text-red-400 border border-red-500/30"
                            }`}
                          >
                            {membership.status === "ACCEPTED"
                              ? `${membership.role}`
                              : membership.status}
                          </span>
                        ) : (
                          <span className="text-xs text-zinc-500">
                            Not a member
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          {membership?.status === "ACCEPTED" && (
                            <Link href={`/dashboard/organizations/${org.id}`}>
                              <Button
                                type="button"
                                variant="secondary"
                                className="w-auto px-3 py-1.5 text-xs"
                              >
                                Manage
                              </Button>
                            </Link>
                          )}

                          {membership?.status === "PENDING" && (
                            <Button
                              type="button"
                              variant="outline"
                              isLoading={isBusy}
                              onClick={() => void handleLeaveOrCancel(org.id)}
                              className="w-auto px-3 py-1.5 text-xs"
                            >
                              Cancel Request
                            </Button>
                          )}

                          {(!membership || membership.status === "REJECTED") &&
                            !hasBlockingMembership && (
                              <Button
                                type="button"
                                variant="primary"
                                isLoading={isBusy}
                                onClick={() => void handleJoin(org.id)}
                                className="w-auto px-3 py-1.5 text-xs"
                              >
                                {membership?.status === "REJECTED"
                                  ? "Re-request Join"
                                  : "Request to Join"}
                              </Button>
                            )}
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

      {!hasBlockingMembership && (
        <CreateOrganizationModal
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          onCreated={() => loadData(1)}
        />
      )}
    </div>
  );
}
