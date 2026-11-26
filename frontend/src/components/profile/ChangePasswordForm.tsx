"ise client";

import { useState, SyntheticEvent } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { userService } from "@/services/user.service";
import { AxiosError } from "axios";

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword !== confirmNewPassword) {
      setError("New password and confirmation do not match");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await userService.changePassword({
        currentPassword,
        newPassword,
        confirmNewPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setSuccess(res.data.message ?? "Password updated successfully");
    } catch (err) {
      const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
        ?.data?.message;

      setError(
        Array.isArray(msg)
          ? msg.join(", ")
          : msg || "Failed to update password.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      <Input
        id="current-password"
        label="Current Password"
        type="password"
        required
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        placeholder="Enter current password"
      />

      <Input
        id="new-password"
        label="New Password"
        type="password"
        required
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        placeholder="Enter new password"
      />

      <Input
        id="confirm-new-password"
        label="Confirm New Password"
        type="password"
        required
        value={confirmNewPassword}
        onChange={(e) => setConfirmNewPassword(e.target.value)}
        placeholder="Confirm new password"
      />

      <Button type="submit" isLoading={isSubmitting} className="sm:w-auto">
        Change Password
      </Button>
    </form>
  );
}
