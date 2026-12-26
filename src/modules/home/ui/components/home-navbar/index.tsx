"use client";

import Link from "next/link";
import { useState } from "react";
import { ClapperboardIcon, SearchIcon, XIcon } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { AuthButton } from "@/modules/auth/ui/components/auth-button";

import { SearchInput } from "./search-input";

export const HomeNavbar = () => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-16 bg-[#11100E]/95 backdrop-blur-md border-b border-border flex items-center px-2.5 sm:px-5 z-50">
        <div className="flex items-center justify-between gap-2 sm:gap-4 w-full">
          {/* Menu and Bespoke Gate 35 Mark */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <SidebarTrigger className="size-10 rounded-sm text-muted-foreground hover:bg-card hover:text-foreground" />
            <Link
              prefetch
              href="/"
              aria-label="Gate 35 Home"
              className="inline-flex items-center py-2 px-1 rounded-sm"
            >
              <BrandLogo />
            </Link>
          </div>

          {/* Desktop Editorial Bottom-Ruled Search Slot */}
          <div className="hidden md:flex flex-1 justify-center max-w-[580px] mx-auto min-w-0">
            <SearchInput />
          </div>

          {/* Right Controls */}
          <div className="flex-shrink-0 items-center flex gap-1.5 sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="md:hidden size-10"
              onClick={() => setMobileSearchOpen((open) => !open)}
              aria-label={mobileSearchOpen ? "Close search" : "Open search"}
              aria-expanded={mobileSearchOpen}
            >
              {mobileSearchOpen ? <XIcon className="size-5" /> : <SearchIcon className="size-5" />}
            </Button>

            <Button
              variant="brass"
              asChild
              className="px-2.5 sm:px-3.5"
              aria-label="Open Gate 35 Studio"
            >
              <Link prefetch href="/studio">
                <ClapperboardIcon className="size-4" />
                <span className="hidden sm:inline">Studio</span>
              </Link>
            </Button>

            <AuthButton />
          </div>
        </div>
      </nav>

      {/* Mobile Search Bar Drawer (pushes cleanly below masthead) */}
      {mobileSearchOpen && (
        <div className="md:hidden fixed top-16 left-0 right-0 bg-surface-rail border-b border-border-strong px-3.5 py-2.5 z-40">
          <SearchInput onSubmitComplete={() => setMobileSearchOpen(false)} />
        </div>
      )}
    </>
  );
};
