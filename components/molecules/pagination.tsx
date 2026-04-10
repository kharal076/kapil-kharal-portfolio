"use client";

import { Button } from "../atoms/Button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
      {/* Prev */}
      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        size="sm"
      >
        Prev
      </Button>

      {/* Page Numbers */}
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;

        return (
          <Button
            key={page}
            onClick={() => {
              onPageChange(page);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`px-3 py-1.5 rounded-lg text-sm border ${
              currentPage === page
                ? "bg-ink-900 text-white border-ink-900"
                : "hover:bg-ink-100"
            }`}
          >
            {page}
          </Button>
        );
      })}

      {/* Next */}
      <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
       size="sm"
      >
        Next
      </Button>
    </div>
  );
}