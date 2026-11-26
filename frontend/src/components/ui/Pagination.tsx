"use client";

import { Button } from "@/components/ui/Button";
import { getNextPage, getPrevPage } from "@/utils/pagination";

interface PaginationProps {
  page: number;
  totalPages: number;
  total?: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  total,
  isLoading = false,
  onPageChange,
}: PaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
      <span>
        Page {page} of {safeTotalPages}
        {typeof total === "number" ? ` (${total} total)` : ""}
      </span>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={page <= 1 || isLoading}
          onClick={() => onPageChange(getPrevPage(page))}
          className="w-auto px-3 py-1.5 text-xs"
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={page >= safeTotalPages || isLoading}
          onClick={() => onPageChange(getNextPage(page, safeTotalPages))}
          className="w-auto px-3 py-1.5 text-xs"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
