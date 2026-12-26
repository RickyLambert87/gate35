import { LikedVideosSection } from "../sections/liked-videos-section";

export const LikedView = () => {
  return (
    <div className="max-w-screen-md mx-auto mb-14 px-4 sm:px-6 pt-5 flex flex-col gap-y-6">
      <div className="pb-4 border-b border-border">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass mb-1">
          Your Archive
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
          Liked Reels
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Screenings you have marked as favourites
        </p>
      </div>
      <LikedVideosSection />
    </div>
  );
};
