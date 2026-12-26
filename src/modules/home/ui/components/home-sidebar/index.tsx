import { SignedIn } from "@clerk/nextjs";

import { Separator } from "@/components/ui/separator";
import { Sidebar, SidebarContent } from "@/components/ui/sidebar";

import { MainSection } from "./main-section";
import { PersonalSection } from "./personal-section";
import { SubscriptionsSection } from "./subscriptions-section";

export const HomeSidebar = () => {
  return (
    <Sidebar className="pt-16 z-40 border-r border-border" collapsible="icon">
      <SidebarContent className="bg-surface-rail px-1 py-2">
        <MainSection />
        <Separator className="bg-border" />
        <PersonalSection />
        <SignedIn>
          <>
            <Separator className="bg-border" />
            <SubscriptionsSection />
          </>
        </SignedIn>
      </SidebarContent>
    </Sidebar>
  );
};
