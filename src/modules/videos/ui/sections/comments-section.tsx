"use client";

import { Suspense } from "react";
import { Loader2Icon } from "lucide-react";
import { ErrorBoundary } from "react-error-boundary";

import { trpc } from "@/trpc/client";
import { DEFAULT_LIMIT } from "@/constants";
import { InfiniteScroll } from "@/components/infinite-scroll";

import { CommentForm } from "@/modules/comments/ui/components/comment-form";
import { CommentItem } from "@/modules/comments/ui/components/comment-item";

interface CommentsSectionProps {
  videoId: string;
}

export const CommentsSection = ({ videoId }: CommentsSectionProps) => {
  return (
    <Suspense fallback={<CommentsSectionSkeleton />}>
      <ErrorBoundary
        fallback={
          <p className="mt-6 text-sm text-muted-foreground">
            Unable to load screening discussion.
          </p>
        }
      >
        <CommentsSectionSuspense videoId={videoId} />
      </ErrorBoundary>
    </Suspense>
  );
};

export const CommentsSectionSkeleton = () => {
  return (
    <div className="mt-8 flex justify-center items-center py-6">
      <Loader2Icon className="text-brass size-6 animate-spin" />
    </div>
  );
};

const CommentsSectionSuspense = ({ videoId }: CommentsSectionProps) => {
  const [comments, query] = trpc.comments.getMany.useSuspenseInfiniteQuery(
    {
      videoId,
      limit: DEFAULT_LIMIT,
    },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    }
  );

  const totalCount = comments.pages[0]?.totalCount ?? 0;

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between pb-2.5 border-b border-border">
          <h2 className="font-display text-xl font-medium tracking-tight text-foreground">
            Screening Discussion
          </h2>
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#968D7F]">
            {totalCount} {totalCount === 1 ? "comment" : "comments"}
          </span>
        </div>
        <CommentForm videoId={videoId} />
        <div className="flex flex-col gap-5 mt-2">
          {comments.pages
            .flatMap((page) => page.items)
            .map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          <InfiniteScroll
            isManual
            hasNextPage={query.hasNextPage}
            isFetchingNextPage={query.isFetchingNextPage}
            fetchNextPage={query.fetchNextPage}
          />
        </div>
      </div>
    </div>
  );
};
