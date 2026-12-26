import Image from "next/image";
import { useMemo } from "react";
import { ListVideoIcon, PlayIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

import { THUMBNAIL_FALLBACK } from "@/modules/videos/constants";

interface PlaylistThumbnailProps {
  title: string;
  videoCount: number;
  className?: string;
  imageUrl?: string | null;
}

export const PlaylistThumbnailSkeleton = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-sm border border-border aspect-video">
      <Skeleton className="size-full rounded-none" />
    </div>
  );
};

export const PlaylistThumbnail = ({
  title,
  videoCount,
  className,
  imageUrl,
}: PlaylistThumbnailProps) => {
  const compactViews = useMemo(() => {
    return Intl.NumberFormat("en", {
      notation: "compact",
    }).format(videoCount);
  }, [videoCount]);

  return (
    <div className={cn("relative pt-3", className)}>
      {/* Stacked cinema sleeve layers */}
      <div className="relative">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[94%] rounded-t-sm border border-border bg-[#181613] aspect-video" />
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-[97%] rounded-t-sm border border-border-strong bg-[#221F1B] aspect-video" />

        {/* Front cover frame */}
        <div className="relative overflow-hidden w-full rounded-sm border border-border-strong group-hover:border-brass/50 transition-colors aspect-video bg-surface-sunken">
          <Image
            src={imageUrl || THUMBNAIL_FALLBACK}
            alt={title}
            className="w-full h-full object-cover"
            fill
          />

          {/* Hover play overlay */}
          <div className="absolute inset-0 bg-[#0A0908]/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="flex items-center gap-x-2 px-3 py-1.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold">
              <PlayIcon className="size-3.5 fill-current" />
              <span>Play collection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reel count badge */}
      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-[2px] bg-[#0A0908]/90 border border-brass/35 text-foreground font-mono text-[11px] font-medium flex items-center gap-x-1.5">
        <ListVideoIcon className="size-3.5 text-brass" />
        {compactViews} reels
      </div>
    </div>
  );
};
