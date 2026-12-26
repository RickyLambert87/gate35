import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Edit2Icon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { UserGetOneOutput } from "../../types";
import { BannerUploadModal } from "./banner-upload-modal";

interface UserPageBannerProps {
  user: UserGetOneOutput;
}

export const UserPageBannerSkeleton = () => {
  return (
    <Skeleton className="w-full max-h-[210px] h-[16vh] md:h-[25vh] rounded-sm" />
  );
};

export const UserPageBanner = ({ user }: UserPageBannerProps) => {
  const { userId } = useAuth();
  const [isBannerUploadModalOpen, setIsBannerUploadModalOpen] = useState(false);

  return (
    <div className="relative group">
      <BannerUploadModal
        userId={user.id}
        open={isBannerUploadModalOpen}
        onOpenChange={setIsBannerUploadModalOpen}
      />
      <div
        className={cn(
          "relative w-full max-h-[210px] h-[16vh] md:h-[25vh] rounded-sm border border-border-strong overflow-hidden",
          user.bannerUrl
            ? "bg-cover bg-center"
            : "bg-gradient-to-br from-[#1A1612] via-[#2B1C13] to-[#11100E]"
        )}
        style={{
          backgroundImage: user.bannerUrl
            ? `url(${user.bannerUrl})`
            : undefined,
        }}
      >
        {!user.bannerUrl && (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(232,93,42,0.22),transparent_55%)]" />
        )}
        <span className="pointer-events-none absolute left-4 bottom-3 px-2.5 py-1 bg-[#0A0908]/80 border border-border-strong rounded-[2px] font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground max-w-[calc(100%-2rem)] truncate">
          Gate 35 Channel Archive
        </span>
        {user.clerkId === userId && (
          <Button
            onClick={() => setIsBannerUploadModalOpen(true)}
            type="button"
            size="icon"
            aria-label="Edit channel banner"
            className="absolute top-3.5 right-3.5 rounded-sm bg-[#0A0908]/80 hover:bg-[#0A0908] border border-border-strong text-foreground opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Edit2Icon className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
