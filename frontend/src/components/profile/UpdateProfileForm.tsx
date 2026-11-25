"use client";

import {
  useEffect,
  useRef,
  useState,
  SyntheticEvent,
  ChangeEvent,
} from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { userService, UserProfileRecord } from "@/services/user.service";
import { AxiosError } from "axios";

interface UpdateProfileFormProps {
  profile: UserProfileRecord | null;
  onUpdated?: (updatedUser: UserProfileRecord) => void;
}

export function UpdateProfileForm({
  profile,
  onUpdated,
}: UpdateProfileFormProps) {
  const { user, refreshUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeUser = profile ?? user;
  const [name, setName] = useState(activeUser?.name ?? "");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    setName(activeUser?.name ?? "");
  }, [activeUser?.name]);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Only image files are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Avatar image must be 5MB or smaller.");
      return;
    }

    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const trimmedName = name.trim();
    const currentName = (activeUser?.name ?? "").trim();

    if (trimmedName === currentName && !avatarFile) {
      setError("Update your name or choose an avatar before saving.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await userService.updateProfile({
        name: trimmedName !== currentName ? trimmedName : undefined,
        avatar: avatarFile ?? undefined,
      });

      const updated = res.data.updatedUser ?? res.data.user;
      if (updated) {
        onUpdated?.(updated);
      }

      setAvatarFile(null);
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
        setAvatarPreview(null);
      }
      if (fileInputRef.current) fileInputRef.current.value = "";

      await refreshUser();
      setSuccess(res.data.message ?? "Profile updated successfully.");
    } catch (err) {
      const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
        ?.data?.message;
      setError(
        Array.isArray(msg)
          ? msg.join(", ")
          : msg || "Failed to update profile.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayedAvatar = avatarPreview ?? activeUser?.avatarUrl ?? null;
  const initial = (activeUser?.name || activeUser?.email || "U")
    .charAt(0)
    .toUpperCase();

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-400">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-sm text-emerald-400">
          {success}
        </div>
      )}

      <div className="flex items-center gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center text-lg font-semibold text-zinc-200">
          {displayedAvatar ? (
            <img
              src={displayedAvatar}
              alt={activeUser?.name || "Avatar"}
              className="h-full w-full object-cover"
            />
          ) : (
            initial
          )}
        </div>

        <div className="space-y-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="w-auto px-3.5 py-2 text-xs"
          >
            Choose Avatar
          </Button>
          <p className="text-xs text-zinc-500">
            {avatarFile ? avatarFile.name : "PNG, JPG, or WEBP (max 5MB)"}
          </p>
        </div>
      </div>

      <Input
        id="profile-name"
        label="Full Name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <Input
        id="profile-email"
        label="Email Address"
        type="email"
        value={activeUser?.email ?? ""}
        disabled
        className="opacity-60 cursor-not-allowed"
      />

      <Button type="submit" isLoading={isSubmitting} className="sm:w-auto">
        Save Profile
      </Button>
    </form>
  );
}
