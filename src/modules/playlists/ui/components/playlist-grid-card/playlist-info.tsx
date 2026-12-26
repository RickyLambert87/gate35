import { Skeleton } from "@/components/ui/skeleton";

import { PlaylistGetManyOutput } from "../../../types";

interface PlaylistInfoProps {
  data: PlaylistGetManyOutput["items"][number];
}

export const PlaylistInfoSkeleton = () => {
  return (
    <div className="flex gap-3">
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-5 w-[85%]" />
        <Skeleton className="h-4 w-[55%]" />
      </div>
    </div>
  );
};

export const PlaylistInfo = ({ data }: PlaylistInfoProps) => {
  return (
    <div className="flex gap-3">
      <div className="min-w-0 flex-1">
        <h3 className="font-display font-medium line-clamp-2 text-[17px] leading-snug text-foreground group-hover:text-brass transition-colors break-words">
          {data.name}
        </h3>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#968D7F] mt-1">
          Curated collection
        </p>
        <p className="font-mono text-xs text-brass mt-1">View full playlist →</p>
      </div>
    </div>
  );
};
