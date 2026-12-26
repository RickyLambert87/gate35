import { TrendingVideosSection } from "../sections/trending-videos-section";

export const TrendingView = () => {
  return (
    <div className="max-w-[1600px] mx-auto mb-14 px-4 sm:px-7 pt-5 flex flex-col gap-y-6">
      <div className="pb-4 border-b border-border">
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
          Trending
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Most popular videos right now
        </p>
      </div>
      <TrendingVideosSection />
    </div>
  );
};
