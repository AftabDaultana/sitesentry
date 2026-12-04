"use client";

import { SyntheticEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { extractAxiosError } from "@/utils/api-error";
import { Building2, Plus, Search, UserPlus, Users } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Pagination } from "../ui/Pagination";
import { CreateOrganizationModal } from "./CreateOrganizationModal";
import { organizationService } from "@/services/organization.service";
import type {
  MyMembershipResponse,
  OrganizationSummary,
} from "@/types/organization";

const ORGS_PAGE_LIMIT = 10;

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

export function JoinOrCreateOrganizationView() {
  const router = useRouter();

  const [isMounted, setIsMounted] = useState(false);
  const [redirectToMyOrg, setRedirectToMyOrg] = useState(false);

  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [joiningOrgId, setJoiningOrgId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && redirectToMyOrg) {
      router.replace("/dashboard/my-organization");
    }
  }, [isMounted, redirectToMyOrg, router]);

  const loadPageData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const meRes = await organizationService.getMyMembership();
      const membership = unwrapMembership(meRes.data as MembershipPayload);

      if (
        membership &&
        (membership.status === "ACCEPTED" || membership.status === "PENDING")
      ) {
        setRedirectToMyOrg(true);
        return;
      }

      const orgsRes = await organizationService.findAll({
        page,
        limit: ORGS_PAGE_LIMIT,
        ...(appliedSearch ? { search: appliedSearch } : {}),
      });

      setOrganizations(orgsRes.data.organizations ?? []);
      setPage(orgsRes.data.pagination?.page ?? 1);
      setTotalPages(orgsRes.data.pagination?.totalPages ?? 1);
      setTotal(orgsRes.data.pagination?.total ?? 0);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to load organizations."));
    } finally {
      setIsLoading(false);
    }
  }, [appliedSearch, page]);

  useEffect(() => {
    void loadPageData();
  }, [loadPageData]);

  const handleSearchSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    setPage(1);
    setAppliedSearch(trimmed);
  };

  const handleRequestJoin = async (orgId: string) => {
    setJoiningOrgId(orgId);
    setError(null);

    try {
      await organizationService.requestToJoin(orgId);
      setRedirectToMyOrg(true);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to send join request."));
      setJoiningOrgId(null);
    }
  };

  const handleOrganizationCreated = async () => {
    setRedirectToMyOrg(true);
  };

  if (redirectToMyOrg) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-[#111111] p-8 text-center text-sm text-zinc-400">
        Redirecting to your organization...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-[#111111] p-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-zinc-300" />
            <h1 className="text-lg font-semibold text-zinc-100">
              Join or Create an Organization
            </h1>
          </div>
          <p className="text-sm text-zinc-400">
            Create a new organization workspace or request to join an existing
            one.
          </p>
        </div>

        <div className="w-fit">
          <Button
            type="button"
            variant="gradient"
            onClick={() => setIsCreateOpen(true)}
            className="gap-1.5 px-4 py-2 text-xs"
          >
            <Plus size={15} />
            Create Organization
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-zinc-800 bg-[#111111] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">
              Available Organizations
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Request access to an active organization below.
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full sm:w-auto items-center gap-2"
          >
            <div className="w-full sm:w-64">
              <Input
                id="org-directory-search"
                placeholder="Search by name or slug..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <div className="w-fit">
              <Button
                type="submit"
                variant="outline"
                className="gap-1.5 px-3 py-2 text-xs"
              >
                <Search size={14} />
                Search
              </Button>
            </div>
          </form>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-sm text-zinc-400">
            Loading organizations...
          </div>
        ) : organizations.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-400">
            {appliedSearch
              ? `No organizations matched "${appliedSearch}".`
              : "No active organizations found. Create one to get started."}
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/80">
            {organizations.map((org) => {
              const isPendingForOrg =
                org.currentUserMembership?.status === "PENDING";
              const isAcceptedForOrg =
                org.currentUserMembership?.status === "ACCEPTED";

              return (
                <div
                  key={org.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-medium text-zinc-100">
                        {org.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-800/80 px-2 py-0.5 text-[11px] text-zinc-300">
                        <Users size={11} />
                        {org.memberCount}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500">/{org.slug}</p>
                  </div>

                  <div className="w-fit">
                    {isAcceptedForOrg ? (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
                        Member
                      </span>
                    ) : isPendingForOrg ? (
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-400">
                        Request Pending
                      </span>
                    ) : (
                      <Button
                        type="button"
                        variant="primary"
                        isLoading={joiningOrgId === org.id}
                        disabled={Boolean(joiningOrgId)}
                        onClick={() => void handleRequestJoin(org.id)}
                        className="gap-1.5 px-3 py-1.5 text-xs"
                      >
                        <UserPlus size={13} />
                        Request to Join
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="border-t border-zinc-800 px-5 py-3">
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            isLoading={isLoading}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </div>
      </div>

      <CreateOrganizationModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={handleOrganizationCreated}
      />
    </div>
  );
}
