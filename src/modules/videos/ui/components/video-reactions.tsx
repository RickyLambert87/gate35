import { toast } from "sonner";
import { useClerk } from "@clerk/nextjs";
import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { trpc } from "@/trpc/client";
import { Button } from "@/components/ui/button";

import { VideoGetOneOutput } from "../../types";

interface VideoReactionsProps {
  videoId: string;
  likes: number;
  dislikes: number;
  viewerReaction: VideoGetOneOutput["viewerReaction"];
}

export const VideoReactions = ({
  videoId,
  likes,
  dislikes,
  viewerReaction,
}: VideoReactionsProps) => {
  const clerk = useClerk();
  const utils = trpc.useUtils();

  const like = trpc.videoReactions.like.useMutation({
    onSuccess: () => {
      utils.videos.getOne.invalidate({ id: videoId });
      utils.playlists.getLiked.invalidate();
    },
    onError: (error) => {
      toast.error("Something went wrong");

      if (error.data?.code === "UNAUTHORIZED") {
        clerk.openSignIn();
      }
    },
  });

  const dislike = trpc.videoReactions.dislike.useMutation({
    onSuccess: () => {
      utils.videos.getOne.invalidate({ id: videoId });
      utils.playlists.getLiked.invalidate();
    },
    onError: (error) => {
      toast.error("Something went wrong");

      if (error.data?.code === "UNAUTHORIZED") {
        clerk.openSignIn();
      }
    },
  });

  return (
    <div className="inline-flex items-center flex-none rounded-sm border border-border-strong overflow-hidden bg-card">
      <Button
        onClick={() => like.mutate({ videoId })}
        disabled={like.isPending || dislike.isPending}
        variant="ghost"
        aria-pressed={viewerReaction === "like"}
        className={cn(
          "rounded-none border-0 gap-2 px-3.5 font-mono text-xs",
          viewerReaction === "like" && "bg-primary/15 text-primary hover:bg-primary/20 hover:text-primary"
        )}
      >
        <ThumbsUpIcon
          className={cn("size-4", viewerReaction === "like" && "fill-primary text-primary")}
        />
        {likes}
      </Button>
      <div className="w-px h-6 bg-border" />
      <Button
        onClick={() => dislike.mutate({ videoId })}
        disabled={like.isPending || dislike.isPending}
        variant="ghost"
        aria-pressed={viewerReaction === "dislike"}
        className={cn(
          "rounded-none border-0 gap-2 px-3.5 font-mono text-xs",
          viewerReaction === "dislike" && "bg-primary/15 text-primary hover:bg-primary/20 hover:text-primary"
        )}
      >
        <ThumbsDownIcon
          className={cn("size-4", viewerReaction === "dislike" && "fill-primary text-primary")}
        />
        {dislikes}
      </Button>
    </div>
  );
};
