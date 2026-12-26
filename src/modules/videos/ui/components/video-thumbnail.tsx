import Image from "next/image";

import { cn, formatDuration } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

import { THUMBNAIL_FALLBACK } from "../../constants";

interface VideoThumbnailProps {
  title: string;
  duration: number;
  imageUrl?: string | null;
  previewUrl?: string | null;
  featured?: boolean;
}

export const VideoThumbnailSkeleton = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-sm border border-border aspect-video">
      <Skeleton className="size-full rounded-none" />
    </div>
  );
};

export const VideoThumbnail = ({
  title,
  imageUrl,
  previewUrl,
  duration,
  featured = false,
}: VideoThumbnailProps) => {
  return (
    <div className="relative group">
      {/* 35mm cinema frame */}
      <div
        className={cn(
          "relative w-full overflow-hidden bg-surface-sunken aspect-video transition-colors duration-300",
          featured
            ? "rounded-none"
            : "rounded-sm border border-border group-hover:border-brass/45"
        )}
      >
        <Image
          src={imageUrl || THUMBNAIL_FALLBACK}
          alt={title}
          fill
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-0"
        />
        <Image
          unoptimized={!!previewUrl}
          src={previewUrl || THUMBNAIL_FALLBACK}
          alt={title}
          fill
          className="h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* Subtle inner brass viewfinder accent on hover */}
        <div className="pointer-events-none absolute inset-1.5 border border-brass/0 group-hover:border-brass/30 transition-colors duration-300" />
      </div>

      {/* Monospace timecode stamp */}
      <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-[2px] bg-[#0A0908]/90 border border-[#F4EFE6]/15 text-foreground font-mono text-[11px] font-medium tracking-wider">
        {formatDuration(duration)}
      </div>
    </div>
  );
};
