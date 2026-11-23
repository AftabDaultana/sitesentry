"use client";

import React from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function DashboardRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute redirectTo="/auth">
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}
