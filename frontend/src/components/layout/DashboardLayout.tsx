"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { organizationService } from "@/services/organization.service";
import type { MyMembershipResponse } from "@/types/organization";
import { LogoutButton } from "../ui/LogoutButton";
import { MouseGradient } from "../ui/MouseGradient";
import { SmtpSettingsModal } from "../outreach/SmtpSettingsModal";
import { Mail, Menu, X } from "lucide-react";
import { Button } from "../ui/Button";

interface NavItem {
  label: string;
  href: string;
}

const CORE_NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/dashboard" },
  { label: "Campaigns", href: "/dashboard/campaigns" },
  { label: "Leads", href: "/dashboard/leads" },
  { label: "Audits", href: "/dashboard/audits" },
  { label: "Inbox", href: "/dashboard/inbox" },
  { label: "Profile", href: "/dashboard/profile" },
];

const ORG_REQUIRED_PREFIXES = [
  "/dashboard/campaigns",
  "/dashboard/leads",
  "/dashboard/audits",
  "/dashboard/inbox",
];

type MembershipState = "ACCEPTED" | "PENDING" | "REJECTED" | "NONE" | null;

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

function isOrgWorkspaceRoute(pathname: string): boolean {
  if (pathname === "/dashboard") return true;
  return ORG_REQUIRED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [smtpModalOpen, setSmtpModalOpen] = useState(false);
  const [membershipState, setMembershipState] = useState<MembershipState>(null);

  useEffect(() => {
    if (!user?.id) {
      setMembershipState(null);
      return;
    }

    let isCancelled = false;

    const checkMembership = async () => {
      try {
        const res = await organizationService.getMyMembership();
        if (isCancelled) return;
        const membership = unwrapMembership(res.data as MembershipPayload);

        if (!membership) {
          setMembershipState("NONE");
        } else {
          setMembershipState(membership.status);
        }
      } catch {
        if (!isCancelled) {
          setMembershipState("NONE");
        }
      }
    };

    void checkMembership();

    return () => {
      isCancelled = true;
    };
  }, [pathname, user?.id]);

  const isAdmin = user?.role === "ADMIN";
  const hasActiveMembership =
    membershipState === null ? null : membershipState === "ACCEPTED";

  const redirectTarget: string | null = (() => {
    if (!user?.id || isAdmin || membershipState === null) {
      return null;
    }

    if (
      membershipState === "ACCEPTED" &&
      (pathname === "/dashboard/join-or-create-organization" ||
        pathname.startsWith("/dashboard/join-or-create-organization/"))
    ) {
      return "/dashboard";
    }

    if (membershipState !== "ACCEPTED" && isOrgWorkspaceRoute(pathname)) {
      return membershipState === "PENDING"
        ? "/dashboard/my-organization"
        : "/dashboard/join-or-create-organization";
    }

    return null;
  })();

  useEffect(() => {
    if (redirectTarget) {
      router.replace(redirectTarget);
    }
  }, [redirectTarget, router]);

  const userDisplay = user?.name || user?.email || "Account";
  const userInitial = userDisplay.charAt(0).toUpperCase() || "U";
  const avatarUrl = (user as { avatarUrl?: string | null } | null)?.avatarUrl;

  const orgNavItems: NavItem[] =
    hasActiveMembership === false
      ? [
          {
            label: "Join or Create Organization",
            href: "/dashboard/join-or-create-organization",
          },
          { label: "My Organization", href: "/dashboard/my-organization" },
        ]
      : [{ label: "My Organization", href: "/dashboard/my-organization" }];

  const navItems: NavItem[] = isAdmin
    ? [
        ...CORE_NAV_ITEMS,
        ...orgNavItems,
        { label: "Users", href: "/dashboard/users" },
        { label: "Organizations", href: "/dashboard/organizations" },
      ]
    : [...CORE_NAV_ITEMS, ...orgNavItems];

  const isCheckingRestrictedRoute =
    Boolean(user?.id) &&
    !isAdmin &&
    membershipState === null &&
    isOrgWorkspaceRoute(pathname);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-zinc-100 flex">
      <MouseGradient color="rgba(120, 80, 255, 0.1)" />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 h-screen bg-[#111111] border-r border-zinc-800 flex flex-col justify-between transform transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="h-16 px-6 border-b border-zinc-800 flex items-center justify-between">
            <Link
              href="/dashboard"
              className="text-lg font-bold tracking-tight text-white"
            >
              SiteSentry
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden h-8 w-8 rounded-full p-0 text-zinc-400 hover:text-white"
              aria-label="Close sidebar"
            >
              <X size={16} />
            </button>
          </div>

          <nav className="p-4 space-y-1" aria-label="Dashboard navigation">
            {navItems.map((item) => {
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-800 text-white border border-zinc-700"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-2 mt-2 border-t border-zinc-800/80">
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  setSmtpModalOpen(true);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 transition-colors text-left"
              >
                <Mail className="w-4 h-4 shrink-0 text-zinc-400" />
                <span>SMTP Settings</span>
              </button>
            </div>
          </nav>
        </div>

        <div className="p-4 border-t border-zinc-800 space-y-3">
          <Link
            href="/dashboard/profile"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-zinc-900 transition-colors"
          >
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-200">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={userDisplay}
                  className="h-full w-full object-cover"
                />
              ) : (
                userInitial
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                Signed in as
              </p>
              <p className="text-sm font-medium text-zinc-200 truncate mt-0.5">
                {userDisplay}
              </p>
            </div>
          </Link>
          <LogoutButton className="w-full" />
        </div>
      </aside>

      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-[#111111]/80 backdrop-blur-xs border-b border-zinc-800 px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden px-2.5 py-1.5"
              aria-label="Open sidebar"
            >
              <Menu size={16} />
            </Button>
            <h1 className="text-base font-semibold text-zinc-100">
              {navItems.find((item) =>
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href),
              )?.label ?? "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2.5 text-sm text-zinc-300 hover:text-white transition-colors"
            >
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-200">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={userDisplay}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  userInitial
                )}
              </div>
              <span className="hidden sm:inline truncate max-w-xs">
                {userDisplay}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          {redirectTarget || isCheckingRestrictedRoute ? null : children}
        </main>
      </div>

      <SmtpSettingsModal
        isOpen={smtpModalOpen}
        onClose={() => setSmtpModalOpen(false)}
      />
    </div>
  );
}
