"use client";

import Link from "next/link";
import { Suspense } from "react";
import { formatDistanceToNow } from "date-fns";
import { PlayIcon } from "lucide-react";
import { ErrorBoundary } from "react-error-boundary";

import { trpc } from "@/trpc/client";
import { DEFAULT_LIMIT } from "@/constants";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/user-avatar";
import { InfiniteScroll } from "@/components/infinite-scroll";

import { VideoGridCard, VideoGridCardSkeleton } from "@/modules/videos/ui/components/video-grid-card";
import { VideoThumbnail } from "@/modules/videos/ui/components/video-thumbnail";

interface HomeVideosSectionProps {
  categoryId?: string;
}

const HomeVideosError = () => {
  return (
    <div className="max-w-lg mx-auto my-12 p-8 bg-card border border-status-error/40 border-t-[3px] border-t-status-error rounded-sm text-center flex flex-col items-center gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-status-error">
        Projection Interrupted
      </span>
      <h2 className="font-display text-2xl font-medium text-foreground">
        Unable to load this screening feed
      </h2>
      <p className="text-sm text-muted-foreground max-w-sm">
        The server did not respond in time. Please refresh the page to retry loading the archive.
      </p>
    </div>
  );
};

export const HomeVideosSection = (props: HomeVideosSectionProps) => {
  return (
    <Suspense key={props.categoryId} fallback={<HomeVideosSectionSkeleton />}>
      <ErrorBoundary fallback={<HomeVideosError />}>
        <HomeVideosSectionSuspense {...props} />
      </ErrorBoundary>
    </Suspense>
  );
};

export const HomeVideosSectionSkeleton = () => {
  return (
    <div className="flex flex-col gap-y-8">
      {/* Featured screening lead skeleton */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] bg-card border border-border rounded-sm overflow-hidden">
        <Skeleton className="aspect-video w-full rounded-none" />
        <div className="p-6 sm:p-7 flex flex-col justify-between gap-6 border-t xl:border-t-0 xl:border-l border-border">
          <div className="space-y-3">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-8 w-11/12" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </div>

      {/* Archive grid skeleton */}
      <div className="gap-x-6 gap-y-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <VideoGridCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

const HomeVideosSectionSuspense = ({ categoryId }: HomeVideosSectionProps) => {
  const [videos, query] = trpc.videos.getMany.useSuspenseInfiniteQuery(
    { categoryId, limit: DEFAULT_LIMIT },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    }
  );

  const items = videos.pages.flatMap((page) => page.items);

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto my-12 p-8 bg-card border border-border rounded-sm text-center flex flex-col items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass">
          Archive Empty
        </span>
        <h2 className="font-display text-2xl font-medium text-foreground">
          No reels on this programme yet
        </h2>
        <p className="text-sm text-muted-foreground max-w-sm">
          Upload your first screening in Gate 35 Studio or switch to another category above.
        </p>
        <div className="mt-2 flex items-center gap-3">
          <Button asChild>
            <Link prefetch href="/studio">
              Open Gate 35 Studio
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const [featured, ...archiveItems] = items;
  const featuredViews = Intl.NumberFormat("en", { notation: "compact" }).format(
    featured.viewCount
  );
  const featuredDate = formatDistanceToNow(featured.createdAt, { addSuffix: true });

  return (
    <div className="flex flex-col gap-y-9">
      {/* Asymmetric Featured Screening Lead */}
      <article className="grid grid-cols-1 xl:grid-cols-[1.42fr_1fr] bg-card border border-border rounded-sm overflow-hidden">
        <Link
          prefetch
          href={`/videos/${featured.id}`}
          className="relative block bg-surface-sunken group"
        >
          <VideoThumbnail
            imageUrl={featured.thumbnailUrl}
            previewUrl={featured.previewUrl}
            title={featured.title}
            duration={featured.duration}
            featured
          />
        </Link>

        <div className="p-5 sm:p-7 flex flex-col justify-between gap-5 border-t xl:border-t-0 xl:border-l border-border bg-gradient-to-b from-[#1D1B17] to-[#171512]">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span
                  className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(232,93,42,0.7)]"
                  aria-hidden="true"
                />
                Featured Screening
              </span>
            </div>

            <Link prefetch href={`/videos/${featured.id}`}>
              <h1 className="font-display text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-foreground mt-3 mb-3 hover:text-brass transition-colors line-clamp-2">
                {featured.title}
              </h1>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
              {featured.description ||
                "Watch this featured reel in the Gate 35 screening room with full captions and discussion."}
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <Link
                prefetch
                href={`/users/${featured.user.id}`}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-foreground hover:text-brass transition-colors"
              >
                <UserAvatar
                  size="sm"
                  imageUrl={featured.user.imageUrl}
                  name={featured.user.name}
                />
                <span>{featured.user.name}</span>
              </Link>
              <span className="font-mono text-xs text-[#968D7F]">
                {featuredViews} views · {featuredDate}
              </span>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <Button asChild>
                <Link prefetch href={`/videos/${featured.id}`}>
                  <PlayIcon className="size-4 fill-current" />
                  Watch Screening
                </Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link prefetch href={`/users/${featured.user.id}`}>
                  Visit Channel
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Remaining Archive Grid */}
      {archiveItems.length > 0 && (
        <section>
          <div className="flex items-baseline justify-between gap-3 mb-5 pb-2.5 border-b border-border">
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
              Latest Screenings
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#968D7F]">
              {items.length} {items.length === 1 ? "reel" : "reels"} loaded
            </span>
          </div>

          <div className="gap-x-6 gap-y-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {archiveItems.map((video) => (
              <VideoGridCard key={video.id} data={video} />
            ))}
          </div>
        </section>
      )}

      <InfiniteScroll
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        fetchNextPage={query.fetchNextPage}
      />
    </div>
  );
};
