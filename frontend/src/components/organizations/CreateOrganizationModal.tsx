"use client";

import { SyntheticEvent, useState } from "react";
import { AxiosError } from "axios";
import { X } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { organizationService } from "@/services/organization.service";

interface CreateOrganizationProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => Promise<void> | void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function CreateOrganizationModal({
  isOpen,
  onClose,
  onCreated,
}: CreateOrganizationProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleNameChange = (value: string) => {
    setName(value);

    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;

    setName("");
    setSlug("");
    setSlugTouched(false);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Organization name is required.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await organizationService.create({
        name: name.trim(),
        ...(slug.trim() ? { slug: slug.trim() } : {}),
      });

      setName("");
      setSlug("");
      setSlugTouched(false);
      await onCreated();
      onClose();
    } catch (err) {
      const msg = (err as AxiosError<{ message?: string | string[] }>)?.response
        ?.data?.message;
      setError(
        Array.isArray(msg)
          ? msg.join(", ")
          : msg || "Failed to create organization.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-[#111111] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <h2 className="text-base font-semibold text-zinc-100">
            Create Organization
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-3.5 py-2 text-xs text-red-400">
              {error}
            </div>
          )}

          <Input
            id="org-name"
            label="Organization Name"
            placeholder="e.g. Acme Security"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            required
          />

          <Input
            id="org-slug"
            label="Slug (optional)"
            placeholder="e.g. acme-security"
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(slugify(e.target.value));
            }}
          />

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gradient"
              isLoading={isSubmitting}
              className="w-auto"
            >
              Create Organization
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
