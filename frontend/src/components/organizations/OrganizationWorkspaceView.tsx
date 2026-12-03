"use client";

import { SyntheticEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import {
  ArrowLeft,
  ArrowRightLeft,
  Check,
  LogOut,
  Power,
  RotateCcw,
  Shield,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Pagination } from "@/components/ui/Pagination";
import { useAuth } from "@/hooks/useAuth";
import { organizationService } from "@/services/organization.service";
import type {
  MembershipStatus,
  MyMembershipResponse,
  OrganizationDetail,
  OrganizationMemberItem,
} from "@/types/organization";

const REQUESTS_PAGE_LIMIT = 10;

interface OrganizationWorkspaceViewProps {
  organizationId: string;
}

function extractAxiosError(err: unknown, fallback: string): string {
  const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
    ?.data?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  return msg || fallback;
}

export function OrganizationWorkspaceView({
  organizationId,
}: OrganizationWorkspaceViewProps) {
  const router = useRouter();
  const { user } = useAuth();

  const [organization, setOrganization] = useState<OrganizationDetail | null>(
    null,
  );
  const [myMembership, setMyMembership] =
    useState<MyMembershipResponse["membership"]>(null);

  const [editName, setEditName] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [isSavingDetails, setIsSavingDetails] = useState(false);

  const [requestStatusFilter, setRequestStatusFilter] =
    useState<MembershipStatus>("PENDING");
  const [requests, setRequests] = useState<OrganizationMemberItem[]>([]);
  const [reqPage, setReqPage] = useState(1);
  const [reqTotalPages, setReqTotalPages] = useState(1);
  const [reqTotal, setReqTotal] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [busyActionKey, setBusyActionKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const currentUserId = user?.id;
  const isSystemAdmin = user?.role === "ADMIN";

  const isOwner = Boolean(
    myMembership &&
    myMembership.organization.id === organizationId &&
    myMembership.status === "ACCEPTED" &&
    myMembership.role === "OWNER",
  );

  const loadWorkspace = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const meRes = await organizationService.getMyMembership();
      const meData = meRes.data.membership ?? null;
      setMyMembership(meData);

      const userIsOwner = Boolean(
        meData &&
        meData.organization.id === organizationId &&
        meData.status === "ACCEPTED" &&
        meData.role === "OWNER",
      );

      const orgRes =
        userIsOwner || !isSystemAdmin
          ? await organizationService.findOne(organizationId)
          : await organizationService.getAdminOrganizationById(organizationId);

      const orgData =
        (orgRes.data as { organization?: OrganizationDetail }).organization ??
        (orgRes.data as unknown as OrganizationDetail);
      setOrganization(orgData);
      setEditName(orgData.name);
      setEditSlug(orgData.slug);

      if (userIsOwner) {
        const reqRes = await organizationService.getJoinRequests(
          organizationId,
          {
            status: requestStatusFilter,
            page: reqPage,
            limit: REQUESTS_PAGE_LIMIT,
          },
        );
        setRequests(reqRes.data.requests);
        setReqPage(reqRes.data.pagination.page);
        setReqTotalPages(reqRes.data.pagination.totalPages);
        setReqTotal(reqRes.data.pagination.total);
      } else {
        setRequests([]);
      }
    } catch (err) {
      setError(extractAxiosError(err, "Failed to load organization."));
    } finally {
      setIsLoading(false);
    }
  }, [isSystemAdmin, organizationId, reqPage, requestStatusFilter]);

  useEffect(() => {
    void loadWorkspace();
  }, [loadWorkspace]);

  const handleToggleOrgStatus = async () => {
    if (!organization) return;

    const isCurrentlyActive = organization.status === "ACTIVE";
    if (
      isCurrentlyActive &&
      !window.confirm(
        `Deactivate "${organization.name}"? Members will lose active workspace access until it is reactivated.`,
      )
    ) {
      return;
    }

    const key = "toggle-org-status";
    setBusyActionKey(key);
    setError(null);
    setNotice(null);

    try {
      await organizationService.toggleStatus(organizationId);
      setNotice(
        isCurrentlyActive
          ? "Organization deactivated."
          : "Organization reactivated.",
      );
      await loadWorkspace();
    } catch (err) {
      setError(extractAxiosError(err, "Failed to toggle organization status."));
    } finally {
      setBusyActionKey(null);
    }
  };

  const handleUpdateDetails = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editName.trim()) {
      setError("Organization name is required.");
      return;
    }

    setIsSavingDetails(true);
    setError(null);
    setNotice(null);

    try {
      await organizationService.update(organizationId, {
        name: editName.trim(),
        ...(editSlug.trim() ? { slug: editSlug.trim() } : {}),
      });
      setNotice("Organization details updated.");
      await loadWorkspace();
    } catch (err) {
      setError(extractAxiosError(err, "Failed to update organization."));
    } finally {
      setIsSavingDetails(false);
    }
  };

  const handleReviewRequest = async (
    memberId: string,
    status: Extract<MembershipStatus, "ACCEPTED" | "REJECTED">,
  ) => {
    const key = `review-${memberId}-${status}`;
    setBusyActionKey(key);
    setError(null);
    setNotice(null);

    try {
      await organizationService.reviewJoinRequest(organizationId, memberId, {
        status,
      });
      setNotice(
        status === "ACCEPTED"
          ? "Join request approved and notification sent."
          : "Join request rejected and notification sent.",
      );
      await loadWorkspace();
    } catch (err) {
      setError(extractAxiosError(err, "Failed to review join request."));
    } finally {
      setBusyActionKey(null);
    }
  };

  const handleToggleRole = async (memberId: string) => {
    const key = `role-${memberId}`;
    setBusyActionKey(key);
    setError(null);
    setNotice(null);

    try {
      await organizationService.toggleMemberRole(organizationId, memberId);
      setNotice("Member role updated.");
      await loadWorkspace();
    } catch (err) {
      setError(extractAxiosError(err, "Failed to toggle member role."));
    } finally {
      setBusyActionKey(null);
    }
  };

  const handleTransferOwnership = async (targetMemberId: string) => {
    const key = `transfer-${targetMemberId}`;
    setBusyActionKey(key);
    setError(null);
    setNotice(null);

    try {
      await organizationService.transferOwnership(organizationId, {
        targetMemberId,
      });
      setNotice("Ownership transferred successfully.");
      await loadWorkspace();
    } catch (err) {
      setError(extractAxiosError(err, "Failed to transfer ownership."));
    } finally {
      setBusyActionKey(null);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    const key = `remove-${memberId}`;
    setBusyActionKey(key);
    setError(null);
    setNotice(null);

    try {
      await organizationService.removeMember(organizationId, memberId);
      setNotice("Member removed from organization.");
      await loadWorkspace();
    } catch (err) {
      setError(extractAxiosError(err, "Failed to remove member."));
    } finally {
      setBusyActionKey(null);
    }
  };

  const handleLeaveOrganization = async () => {
    const key = "leave-org";
    setBusyActionKey(key);
    setError(null);

    try {
      await organizationService.leaveOrganization(organizationId);
      router.push("/dashboard/organizations");
    } catch (err) {
      setError(extractAxiosError(err, "Failed to leave organization."));
      setBusyActionKey(null);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-[#111111] p-8 text-center text-sm text-zinc-400">
        Loading organization workspace...
      </div>
    );
  }

  if (!organization) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-6 text-sm text-red-300">
          {error || "Organization not found."}
        </div>
        <Link href="/dashboard/organizations">
          <div className="w-fit">
            <Button
              type="button"
              variant="outline"
              className="gap-1.5 px-3 py-1.5 text-xs"
            >
              <ArrowLeft size={14} />
              Back to Organizations
            </Button>
          </div>
        </Link>
      </div>
    );
  }

  const members = organization.members ?? [];
  const isOrgActive = organization.status === "ACTIVE";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/dashboard/organizations"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <ArrowLeft size={13} />
            Back to Organizations
          </Link>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-semibold text-zinc-100">
              {organization.name}
            </h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                isOrgActive
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                  : "bg-zinc-700/40 text-zinc-400 border border-zinc-700"
              }`}
            >
              {organization.status}
            </span>
          </div>
          <p className="text-xs text-zinc-500">/{organization.slug}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isSystemAdmin && (
            <div className="w-fit">
              <Button
                type="button"
                variant={isOrgActive ? "outline" : "primary"}
                isLoading={busyActionKey === "toggle-org-status"}
                onClick={() => void handleToggleOrgStatus()}
                className="gap-1.5 px-3 py-1.5 text-xs"
              >
                {isOrgActive ? (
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
          )}

          {myMembership &&
            myMembership.organization.id === organizationId &&
            !isOwner && (
              <div className="w-fit">
                <Button
                  type="button"
                  variant="outline"
                  isLoading={busyActionKey === "leave-org"}
                  onClick={() => void handleLeaveOrganization()}
                  className="gap-1.5 px-3 py-1.5 text-xs"
                >
                  <LogOut size={14} />
                  Leave Organization
                </Button>
              </div>
            )}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-sm text-emerald-300">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="rounded-md p-1 text-emerald-300/80 hover:bg-emerald-500/10 hover:text-emerald-200 transition-colors"
            aria-label="Dismiss notice"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {isOwner && (
        <section className="rounded-xl border border-zinc-800 bg-[#111111] p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Organization Settings
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Update your organization name or slug.
            </p>
          </div>

          <form
            onSubmit={handleUpdateDetails}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <Input
              id="edit-org-name"
              label="Organization Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              required
            />
            <Input
              id="edit-org-slug"
              label="Slug"
              value={editSlug}
              onChange={(e) => setEditSlug(e.target.value)}
            />
            <div className="sm:col-span-2 flex justify-start">
              <div className="w-fit">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSavingDetails}
                  className="px-4 py-2 text-xs"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </form>
        </section>
      )}

      {isOwner && (
        <section className="rounded-xl border border-zinc-800 bg-[#111111] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">
                Join Requests
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Approve or reject membership requests for this organization.
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {(["PENDING", "ACCEPTED", "REJECTED"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setReqPage(1);
                    setRequestStatusFilter(status);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    requestStatusFilter === status
                      ? "bg-zinc-800 text-white border border-zinc-700"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {requests.length === 0 ? (
            <div className="p-6 text-center text-sm text-zinc-400">
              No {requestStatusFilter.toLowerCase()} join requests.
            </div>
          ) : (
            <div className="divide-y divide-zinc-800/80">
              {requests.map((reqItem) => {
                const isAccepting =
                  busyActionKey === `review-${reqItem.id}-ACCEPTED`;
                const isRejecting =
                  busyActionKey === `review-${reqItem.id}-REJECTED`;

                return (
                  <div
                    key={reqItem.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        {reqItem.user.name || reqItem.user.email}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {reqItem.user.email}
                      </p>
                    </div>

                    {reqItem.status === "PENDING" ? (
                      <div className="flex items-center gap-2">
                        <div className="w-fit">
                          <Button
                            type="button"
                            variant="primary"
                            isLoading={isAccepting}
                            disabled={isRejecting}
                            onClick={() =>
                              void handleReviewRequest(reqItem.id, "ACCEPTED")
                            }
                            className="gap-1 px-3 py-1.5 text-xs"
                          >
                            <Check size={13} />
                            Approve
                          </Button>
                        </div>
                        <div className="w-fit">
                          <Button
                            type="button"
                            variant="danger"
                            isLoading={isRejecting}
                            disabled={isAccepting}
                            onClick={() =>
                              void handleReviewRequest(reqItem.id, "REJECTED")
                            }
                            className="gap-1 px-3 py-1.5 text-xs"
                          >
                            <X size={13} />
                            Reject
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <span className="rounded-full border border-zinc-700 bg-zinc-800/70 px-2.5 py-0.5 text-xs text-zinc-300">
                        {reqItem.status}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="border-t border-zinc-800 px-5 py-3">
            <Pagination
              page={reqPage}
              totalPages={reqTotalPages}
              total={reqTotal}
              isLoading={isLoading}
              onPageChange={(nextPage) => setReqPage(nextPage)}
            />
          </div>
        </section>
      )}

      {members.length > 0 && (
        <section className="rounded-xl border border-zinc-800 bg-[#111111] overflow-hidden">
          <div className="border-b border-zinc-800 bg-zinc-900/80 px-5 py-4">
            <h3 className="text-sm font-semibold text-zinc-100">Members</h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Active members in {organization.name}.
            </p>
          </div>

          <div className="divide-y divide-zinc-800/80">
            {members.map((member) => {
              const isSelf = member.userId === currentUserId;
              const canManageTarget = isOwner && !isSelf;

              return (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-zinc-100">
                          {member.user.name || member.user.email}
                        </span>
                        <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                          {member.role}
                        </span>
                        {isSelf && (
                          <span className="text-[11px] text-zinc-500">
                            (You)
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400">
                        {member.user.email}
                      </p>
                    </div>
                  </div>

                  {canManageTarget && (
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="w-fit">
                        <Button
                          type="button"
                          variant="outline"
                          isLoading={busyActionKey === `role-${member.id}`}
                          onClick={() => void handleToggleRole(member.id)}
                          className="gap-1 px-2.5 py-1.5 text-xs"
                        >
                          <Shield size={13} />
                          {member.role === "OWNER"
                            ? "Make Member"
                            : "Make Owner"}
                        </Button>
                      </div>

                      {member.status === "ACCEPTED" && (
                        <div className="w-fit">
                          <Button
                            type="button"
                            variant="secondary"
                            isLoading={
                              busyActionKey === `transfer-${member.id}`
                            }
                            onClick={() =>
                              void handleTransferOwnership(member.id)
                            }
                            className="gap-1 px-2.5 py-1.5 text-xs"
                          >
                            <ArrowRightLeft size={13} />
                            Transfer Owner
                          </Button>
                        </div>
                      )}

                      <div className="w-fit">
                        <Button
                          type="button"
                          variant="danger"
                          isLoading={busyActionKey === `remove-${member.id}`}
                          onClick={() => void handleRemoveMember(member.id)}
                          className="gap-1 px-2.5 py-1.5 text-xs"
                        >
                          <Trash2 size={13} />
                          Remove
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
