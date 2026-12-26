import { SubscribedVideosSection } from "../sections/subscribed-videos-section";

export const SubscribedView = () => {
  return (
    <div className="max-w-[1600px] mx-auto mb-14 px-4 sm:px-7 pt-5 flex flex-col gap-y-6">
      <div className="pb-4 border-b border-border">
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
          Subscriptions
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Latest videos from channels you subscribe to
        </p>
      </div>
      <SubscribedVideosSection />
    </div>
  );
};
