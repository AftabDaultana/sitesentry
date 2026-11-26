"use client";

import { useState, useEffect } from "react";
import { UpdateProfileForm } from "./UpdateProfileForm";
import { ChangePasswordForm } from "./ChangePasswordForm";
import { userService, UserProfileRecord } from "@/services/user.service";
import { AxiosError } from "axios";

export function ProfileView() {
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const res = await userService.getProfile();
        if (active) {
          setProfile(res.data.user);
        }
      } catch (err) {
        if (!active) return;
        const msg = (err as AxiosError<{ message?: string | string[] }>)
          ?.response?.data?.message;
        setError(
          Array.isArray(msg)
            ? msg.join(", ")
            : msg || "Failed to load profile.",
        );
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadProfile();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}

      <section className="rounded-xl border border-zinc-800 bg-[#111111] p-6">
        <h2 className="text-base font-semibold text-white">Profile Details</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Update your display name and profile picture.
        </p>

        <div className="mt-5">
          {isLoading ? (
            <p className="text-sm text-zinc-400">Loading profile...</p>
          ) : (
            <UpdateProfileForm
              profile={profile}
              onUpdated={(updatedUser) =>
                setProfile((prev) => ({ ...prev, ...updatedUser }))
              }
            />
          )}
        </div>
      </section>

      <section className="rounded-xl border border-zinc-800 bg-[#111111] p-6">
        <h2 className="text-base font-semibold text-white">Change Password</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Enter your current password and choose a new password.
        </p>

        <div className="mt-5">
          <ChangePasswordForm />
        </div>
      </section>
    </div>
  );
}
