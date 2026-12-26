import { TrendingVideosSection } from "../sections/trending-videos-section";

export const TrendingView = () => {
  return (
    <div className="max-w-[1600px] mx-auto mb-14 px-4 sm:px-7 pt-5 flex flex-col gap-y-6">
      <div className="pb-4 border-b border-border">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass mb-1">
          Programme Highlights
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
          Trending Screenings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Most-watched reels across Gate 35 right now
        </p>
      </div>
      <TrendingVideosSection />
    </div>
  );
};
