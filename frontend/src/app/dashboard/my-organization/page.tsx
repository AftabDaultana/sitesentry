"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { Building2, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OrganizationWorkspaceView } from "@/components/organizations/OrganizationWorkspaceView";
import { organizationService } from "@/services/organization.service";
import type { MyMembershipResponse } from "@/types/organization";

function extractAxiosError(err: unknown, fallback: string): string {
  const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
    ?.data?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  return msg || fallback;
}

type MembershipPayload =
  | MyMembershipResponse
  | { data?: MyMembershipResponse | null };

function unwrapMembership(
  payload: MembershipPayload | null | undefined,
): MyMembershipResponse["membership"] {
  if (!payload) return null;
  if ("membership" in payload && payload.membership !== undefined) {
    return payload.membership;
  }
  if ("data" in payload && payload.data && "membership" in payload.data) {
    return payload.data.membership ?? null;
  }
  return null;
}

export default function MyOrganizationPage() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [myMembership, setMyMembership] =
    useState<MyMembershipResponse["membership"]>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelling, setIsCancelling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && shouldRedirect) {
      router.replace("/dashboard/join-or-create-organization");
    }
  }, [isMounted, router, shouldRedirect]);

  const loadMembership = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setShouldRedirect(false);

    try {
      const res = await organizationService.getMyMembership();
      const membership = unwrapMembership(res.data as MembershipPayload);

      if (!membership || membership.status === "REJECTED") {
        setMyMembership(null);
        setShouldRedirect(true);
        return;
      }

      setMyMembership(membership);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to load your organization."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembership();
  }, [loadMembership]);

  const handleCancelRequest = async () => {
    if (!myMembership) return;

    setIsCancelling(true);
    setError(null);

    try {
      await organizationService.leaveOrganization(myMembership.organization.id);
      setMyMembership(null);
      setShouldRedirect(true);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to cancel join request."));
      setIsCancelling(false);
    }
  };

  if (isLoading || shouldRedirect) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-[#111111] p-8 text-center text-sm text-zinc-400">
        {shouldRedirect
          ? "Redirecting to organization setup..."
          : "Loading your organization..."}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-6 text-sm text-red-300">
        {error}
      </div>
    );
  }

  if (!myMembership) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-[#111111] p-6 text-sm text-zinc-400">
        No organization membership found.
      </div>
    );
  }

  if (myMembership.status === "PENDING") {
    return (
      <div className="rounded-xl border border-zinc-800 bg-[#111111] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg border border-amber-500/30 bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
              <Clock size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-zinc-100">
                  {myMembership.organization.name}
                </h2>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-400">
                  PENDING APPROVAL
                </span>
              </div>
              <p className="text-xs text-zinc-500 mt-0.5">
                /{myMembership.organization.slug}
              </p>
              <p className="text-sm text-zinc-400 mt-2">
                Your membership request is awaiting approval from the
                organization owner. You will gain workspace access once
                approved.
              </p>
            </div>
          </div>

          <div className="w-fit">
            <Button
              type="button"
              variant="outline"
              isLoading={isCancelling}
              onClick={() => void handleCancelRequest()}
              className="gap-1.5 px-3 py-1.5 text-xs"
            >
              <XCircle size={14} />
              Cancel Request
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {myMembership.organization.status === "INACTIVE" && (
        <div className="flex items-center gap-2.5 rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-300">
          <Building2 size={16} className="shrink-0 text-amber-400" />
          <span>
            This organization is currently <strong>INACTIVE</strong>. Contact a
            platform administrator if you need it reactivated.
          </span>
        </div>
      )}

      <OrganizationWorkspaceView
        organizationId={myMembership.organization.id}
      />
    </div>
  );
}
