import Link from "next/link";
import { useUser } from "@clerk/nextjs";

import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/user-avatar";
import {
  SidebarHeader,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";

export const StudioSidebarHeader = () => {
  const { user } = useUser();
  const { state } = useSidebar();

  if (!user) {
    return (
      <SidebarHeader className="flex items-center justify-center pb-4">
        <Skeleton className="size-[96px] rounded-sm" />
        <div className="flex flex-col items-center mt-2 gap-y-2">
          <Skeleton className="h-3.5 w-[76px]" />
          <Skeleton className="h-4 w-[108px]" />
        </div>
      </SidebarHeader>
    );
  }

  if (state === "collapsed") {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="Your channel" asChild className="min-h-10 rounded-sm">
          <Link prefetch href="/users/current">
            <UserAvatar
              imageUrl={user.imageUrl}
              name={user.fullName ?? "User"}
              size="xs"
            />
            <span className="text-sm">Your channel</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <SidebarHeader className="flex items-center justify-center pb-5 mb-1 border-b border-border">
      <Link prefetch href="/users/current">
        <UserAvatar
          imageUrl={user.imageUrl}
          name={user.fullName ?? "User"}
          className="size-[96px] border-brass/35 hover:opacity-90 transition-opacity"
        />
      </Link>
      <div className="flex flex-col items-center mt-3 gap-y-1 text-center">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-brass">
          Your Channel
        </p>
        <p className="font-display text-base font-medium text-foreground">
          {user.fullName}
        </p>
      </div>
    </SidebarHeader>
  );
};
