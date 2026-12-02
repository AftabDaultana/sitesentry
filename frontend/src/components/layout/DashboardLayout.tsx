"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { LogoutButton } from "../ui/LogoutButton";
import { MouseGradient } from "../ui/MouseGradient";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";

interface NavItem {
  label: string;
  href: string;
}

const BASE_NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/dashboard" },
  { label: "Organizations", href: "/dashboard/organizations" },
  { label: "Campaigns", href: "/dashboard/campaigns" },
  { label: "Leads", href: "/dashboard/leads" },
  { label: "Audits", href: "/dashboard/audits" },
  { label: "Profile", href: "/dashboard/profile" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userDisplay = user?.name || user?.email || "Account";
  const userInitial = userDisplay.charAt(0).toUpperCase() || "U";
  const avatarUrl = (user as { avatarUrl?: string | null } | null)?.avatarUrl;

  const navItems: NavItem[] =
    user?.role === "ADMIN"
      ? [...BASE_NAV_ITEMS, { label: "Users", href: "/dashboard/users" }]
      : BASE_NAV_ITEMS;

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
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-[#111111] border-r border-zinc-800 flex flex-col justify-between transform transition-transform duration-200 lg:static lg:translate-x-0 ${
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

        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
