import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { AuthButton } from "@/modules/auth/ui/components/auth-button";

import { StudioUploadModal } from "../studio-upload-modal";

export const StudioNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-[#11100E]/95 backdrop-blur-md border-b border-border flex items-center px-2.5 sm:px-5 z-50">
      <div className="flex items-center justify-between gap-3 w-full">
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
          <SidebarTrigger className="size-10 rounded-sm text-muted-foreground hover:bg-card hover:text-foreground" />
          <Link
            prefetch
            href="/studio"
            aria-label="Gate 35 Studio"
            className="inline-flex items-center py-2 px-1 rounded-sm"
          >
            <BrandLogo studio />
          </Link>
        </div>

        <div className="flex-shrink-0 items-center flex gap-2.5">
          <StudioUploadModal />
          <AuthButton />
        </div>
      </div>
    </nav>
  );
};
