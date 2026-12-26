"use client";

import Link from "next/link";
import { Suspense } from "react";
import { format } from "date-fns";
import { Globe2Icon, LockIcon } from "lucide-react";
import { ErrorBoundary } from "react-error-boundary";

import { trpc } from "@/trpc/client";
import { DEFAULT_LIMIT } from "@/constants";
import { cn, snakeCaseToTitle } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { InfiniteScroll } from "@/components/infinite-scroll";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { VideoThumbnail } from "@/modules/videos/ui/components/video-thumbnail";

const StudioStatusBadge = ({ status }: { status?: string | null }) => {
  const normalized = (status || "error").toLowerCase();
  const label = snakeCaseToTitle(status || "error");
  const isReady = normalized === "ready";
  const isError = normalized === "error" || normalized === "errored";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm font-mono text-[11px] font-medium whitespace-nowrap border",
        isReady && "bg-status-ready/15 text-status-ready border-status-ready/30",
        isError && "bg-status-error/15 text-status-error border-status-error/35",
        !isReady && !isError && "bg-brass/15 text-brass border-brass/35"
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
};

export const VideosSection = () => {
  return (
    <Suspense fallback={<VideosSectionSkeleton />}>
      <ErrorBoundary
        fallback={
          <div className="p-6 bg-card border border-status-error/40 border-t-[3px] border-t-status-error rounded-sm text-center">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-status-error mb-1">
              Studio Feed Error
            </p>
            <p className="text-sm text-muted-foreground">
              Unable to load your uploaded reels. Please refresh and try again.
            </p>
          </div>
        }
      >
        <VideosSectionSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const VideosSectionSkeleton = () => {
  return (
    <div className="border border-border rounded-sm bg-card overflow-hidden">
      <Table>
        <TableHeader className="bg-surface-rail">
          <TableRow>
            <TableHead className="pl-5 w-[440px] font-mono text-[11px] uppercase tracking-wider">
              Reel
            </TableHead>
            <TableHead className="font-mono text-[11px] uppercase tracking-wider">
              Visibility
            </TableHead>
            <TableHead className="font-mono text-[11px] uppercase tracking-wider">
              Mux Status
            </TableHead>
            <TableHead className="font-mono text-[11px] uppercase tracking-wider">
              Date
            </TableHead>
            <TableHead className="text-right font-mono text-[11px] uppercase tracking-wider">
              Views
            </TableHead>
            <TableHead className="text-right font-mono text-[11px] uppercase tracking-wider">
              Comments
            </TableHead>
            <TableHead className="text-right pr-5 font-mono text-[11px] uppercase tracking-wider">
              Likes
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 5 }).map((_, index) => (
            <TableRow key={index}>
              <TableCell className="pl-5">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-[72px] w-32 shrink-0" />
                  <div className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-[180px]" />
                    <Skeleton className="h-3 w-[140px]" />
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-16" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-6 w-20" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-24" />
              </TableCell>
              <TableCell className="text-right">
                <Skeleton className="h-4 w-10 ml-auto" />
              </TableCell>
              <TableCell className="text-right">
                <Skeleton className="h-4 w-10 ml-auto" />
              </TableCell>
              <TableCell className="text-right pr-5">
                <Skeleton className="h-4 w-10 ml-auto" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

const VideosSectionSuspense = () => {
  const [videos, query] = trpc.studio.getMany.useSuspenseInfiniteQuery(
    {
      limit: DEFAULT_LIMIT,
    },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    }
  );

  const items = videos.pages.flatMap((page) => page.items);

  if (items.length === 0) {
    return (
      <div className="p-10 bg-card border border-border rounded-sm text-center flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass">
          Editing Bay Empty
        </span>
        <h2 className="font-display text-xl font-medium text-foreground">
          No reels uploaded yet
        </h2>
        <p className="text-sm text-muted-foreground max-w-md">
          Click Upload Reel in the top bar to send your first video through Mux and start editing metadata.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop Ledger Table */}
      <div className="hidden md:block border border-border rounded-sm bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-surface-rail">
            <TableRow className="hover:bg-surface-rail">
              <TableHead className="pl-5 w-[440px] font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Reel
              </TableHead>
              <TableHead className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Visibility
              </TableHead>
              <TableHead className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Mux Status
              </TableHead>
              <TableHead className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Date
              </TableHead>
              <TableHead className="text-right font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Views
              </TableHead>
              <TableHead className="text-right font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Comments
              </TableHead>
              <TableHead className="text-right pr-5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
                Likes
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((video) => (
              <Link
                prefetch
                href={`/studio/videos/${video.id}`}
                key={video.id}
                legacyBehavior
              >
                <TableRow className="cursor-pointer hover:bg-[#24211D]">
                  <TableCell className="pl-5">
                    <div className="flex items-center gap-4">
                      <div className="relative aspect-video w-32 shrink-0">
                        <VideoThumbnail
                          imageUrl={video.thumbnailUrl}
                          previewUrl={video.previewUrl}
                          title={video.title}
                          duration={video.duration || 0}
                        />
                      </div>
                      <div className="flex flex-col overflow-hidden gap-y-1 min-w-0">
                        <span className="font-medium text-sm text-foreground line-clamp-1">
                          {video.title}
                        </span>
                        <span className="text-xs text-muted-foreground line-clamp-1">
                          {video.description || "No programme notes"}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <div className="flex items-center font-mono text-xs text-muted-foreground">
                      {video.visibility === "private" ? (
                        <LockIcon className="size-3.5 mr-2 text-brass" />
                      ) : (
                        <Globe2Icon className="size-3.5 mr-2 text-muted-foreground" />
                      )}
                      {snakeCaseToTitle(video.visibility)}
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <StudioStatusBadge status={video.muxStatus} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap font-mono text-xs text-[#968D7F]">
                    {format(new Date(video.createdAt), "d MMM yyyy")}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap font-mono text-xs text-foreground">
                    {video.viewCount}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap font-mono text-xs text-muted-foreground">
                    {video.commentCount}
                  </TableCell>
                  <TableCell className="text-right pr-5 whitespace-nowrap font-mono text-xs text-muted-foreground">
                    {video.likeCount}
                  </TableCell>
                </TableRow>
              </Link>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Stacked Cards (zero horizontal overflow at 390px) */}
      <div className="flex flex-col gap-3 md:hidden">
        {items.map((video) => (
          <Link
            prefetch
            href={`/studio/videos/${video.id}`}
            key={video.id}
            className="block bg-card border border-border rounded-sm p-3.5 hover:border-brass/40 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="relative aspect-video w-28 shrink-0">
                <VideoThumbnail
                  imageUrl={video.thumbnailUrl}
                  previewUrl={video.previewUrl}
                  title={video.title}
                  duration={video.duration || 0}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-foreground line-clamp-2 leading-snug mb-2">
                  {video.title}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <StudioStatusBadge status={video.muxStatus} />
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {snakeCaseToTitle(video.visibility)}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-border flex items-center justify-between font-mono text-[11px] text-[#968D7F]">
              <span>{format(new Date(video.createdAt), "d MMM yyyy")}</span>
              <span>
                {video.viewCount} views · {video.likeCount} likes
              </span>
            </div>
          </Link>
        ))}
      </div>

      <InfiniteScroll
        isManual
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        fetchNextPage={query.fetchNextPage}
      />
    </div>
  );
};
