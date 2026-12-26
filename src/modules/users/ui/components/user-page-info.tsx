import Link from "next/link";
import { useClerk, useAuth } from "@clerk/nextjs";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/user-avatar";

import { UserGetOneOutput } from "../../types";

import { useSubscription } from "@/modules/subscriptions/hooks/use-subscription";
import { SubscriptionButton } from "@/modules/subscriptions/ui/components/subscription-button";

interface UserPageInfoProps {
  user: UserGetOneOutput;
}

export const UserPageInfoSkeleton = () => {
  return (
    <div className="py-6 border-b border-border">
      {/* Mobile layout */}
      <div className="flex flex-col md:hidden">
        <div className="flex items-center gap-3">
          <Skeleton className="h-[60px] w-[60px] rounded-sm" />
          <div className="flex-1 min-w-0">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-48 mt-1.5" />
          </div>
        </div>
        <Skeleton className="h-10 w-full mt-3 rounded-sm" />
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center gap-5">
        <Skeleton className="h-[112px] w-[112px] rounded-sm" />
        <div className="flex-1 min-w-0">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-4 w-48 mt-3" />
          <Skeleton className="h-10 w-36 mt-4 rounded-sm" />
        </div>
      </div>
    </div>
  );
};

export const UserPageInfo = ({ user }: UserPageInfoProps) => {
  const { userId, isLoaded } = useAuth();
  const clerk = useClerk();

  const { isPending, onClick } = useSubscription({
    userId: user.id,
    isSubscribed: user.viewerSubscribed,
  });

  return (
    <div className="py-6 border-b border-border">
      {/* Mobile layout */}
      <div className="flex flex-col md:hidden">
        <div className="flex items-center gap-3.5">
          <UserAvatar
            size="lg"
            imageUrl={user.imageUrl}
            name={user.name}
            className="h-[60px] w-[60px] border-brass/35"
            onClick={() => {
              if (user.clerkId === userId) {
                clerk.openUserProfile();
              }
            }}
          />
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-2xl font-medium tracking-tight text-foreground">
              {user.name}
            </h1>
            <div className="flex items-center gap-1.5 font-mono text-xs text-[#968D7F] mt-1">
              <span>{user.subscriberCount} subscribers</span>
              <span>·</span>
              <span>{user.videoCount} reels</span>
            </div>
          </div>
        </div>
        {userId === user.clerkId ? (
          <Button variant="brass" asChild className="w-full mt-4">
            <Link prefetch href="/studio">
              Open Gate 35 Studio
            </Link>
          </Button>
        ) : (
          <SubscriptionButton
            disabled={isPending || !isLoaded}
            isSubscribed={user.viewerSubscribed}
            onClick={onClick}
            className="w-full mt-4"
          />
        )}
      </div>

      {/* Desktop layout */}
      <div className="hidden md:flex items-center justify-between gap-6">
        <div className="flex items-center gap-5 min-w-0">
          <UserAvatar
            size="xl"
            imageUrl={user.imageUrl}
            name={user.name}
            className={cn(
              "h-[112px] w-[112px] border-brass/35",
              userId === user.clerkId &&
                "cursor-pointer hover:opacity-85 transition-opacity duration-200"
            )}
            onClick={() => {
              if (user.clerkId === userId) {
                clerk.openUserProfile();
              }
            }}
          />
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-3xl lg:text-4xl font-medium tracking-tight text-foreground truncate">
              {user.name}
            </h1>
            <div className="flex items-center gap-2 font-mono text-xs text-[#968D7F] mt-2">
              <span>{user.subscriberCount} subscribers</span>
              <span>·</span>
              <span>{user.videoCount} reels</span>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          {userId === user.clerkId ? (
            <Button variant="brass" asChild>
              <Link prefetch href="/studio">
                Open Gate 35 Studio
              </Link>
            </Button>
          ) : (
            <SubscriptionButton
              disabled={isPending || !isLoaded}
              isSubscribed={user.viewerSubscribed}
              onClick={onClick}
            />
          )}
        </div>
      </div>
    </div>
  );
};
