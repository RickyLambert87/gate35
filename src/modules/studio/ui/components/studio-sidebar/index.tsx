"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOutIcon, VideoIcon } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { StudioSidebarHeader } from "./studio-sidebar-header";

export const StudioSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar className="pt-16 z-40 border-r border-border" collapsible="icon">
      <SidebarContent className="bg-surface-rail px-1 py-2">
        <SidebarGroup>
          <SidebarMenu>
            <StudioSidebarHeader />
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={pathname === "/studio"}
                tooltip="Content"
                asChild
                className="relative min-h-10 rounded-sm data-[active=true]:bg-card data-[active=true]:text-foreground data-[active=true]:font-semibold data-[active=true]:before:content-[''] data-[active=true]:before:absolute data-[active=true]:before:left-0 data-[active=true]:before:top-2 data-[active=true]:before:bottom-2 data-[active=true]:before:w-[3px] data-[active=true]:before:bg-primary"
              >
                <Link prefetch href="/studio" className="flex items-center gap-3.5">
                  <VideoIcon
                    className={pathname === "/studio" ? "size-5 text-primary" : "size-5"}
                  />
                  <span className="text-sm">Content</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <Separator className="my-2 bg-border" />
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Exit studio"
                asChild
                className="min-h-10 rounded-sm"
              >
                <Link prefetch href="/" className="flex items-center gap-3.5">
                  <LogOutIcon className="size-5" />
                  <span className="text-sm">Exit studio</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
