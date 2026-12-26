"use client";

import { Suspense, useState } from "react";
import { SearchIcon, XIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

import { APP_URL } from "@/constants";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface SearchInputProps {
  onSubmitComplete?: () => void;
}

export const SearchInput = ({ onSubmitComplete }: SearchInputProps) => {
  return (
    <Suspense fallback={<Skeleton className="h-10 w-full" />}>
      <SearchInputSuspense onSubmitComplete={onSubmitComplete} />
    </Suspense>
  );
};

const SearchInputSuspense = ({ onSubmitComplete }: SearchInputProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const query = searchParams.get("query") || "";
  const categoryId = searchParams.get("categoryId") || "";

  const [value, setValue] = useState(query);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const url = new URL("/search", APP_URL);
    const newQuery = value.trim();

    url.searchParams.set("query", encodeURIComponent(newQuery));

    if (categoryId) {
      url.searchParams.set("categoryId", categoryId);
    }

    if (newQuery === "") {
      url.searchParams.delete("query");
    }

    setValue(newQuery);
    router.push(url.toString());
    onSubmitComplete?.();
  };

  return (
    <form
      className="flex w-full max-w-[580px] bg-surface-sunken border border-border border-b-2 border-b-border-strong rounded-sm focus-within:border-border-strong focus-within:border-b-primary transition-colors overflow-hidden"
      onSubmit={handleSearch}
      role="search"
    >
      <div className="relative flex-1 min-w-0">
        <label htmlFor="gate35-search-input" className="sr-only">
          Search screenings, filmmakers, or topics
        </label>
        <input
          id="gate35-search-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="text"
          placeholder="Search screenings, filmmakers, or topics..."
          className="w-full h-10 pl-3.5 pr-10 bg-transparent text-sm text-foreground placeholder:text-[#968D7F] focus:outline-none"
        />
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Clear search"
            onClick={() => setValue("")}
            className="absolute right-0.5 top-1/2 -translate-y-1/2 size-9 text-muted-foreground hover:text-foreground"
          >
            <XIcon className="size-4" />
          </Button>
        )}
      </div>
      <button
        disabled={!value.trim()}
        type="submit"
        aria-label="Search"
        className="px-3.5 h-10 inline-flex items-center gap-1.5 border-l border-border bg-transparent text-muted-foreground font-mono text-[11px] uppercase tracking-[0.08em] hover:bg-card hover:text-foreground disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0"
      >
        <SearchIcon className="size-4" />
        <span className="hidden sm:inline">Find</span>
      </button>
    </form>
  );
};
