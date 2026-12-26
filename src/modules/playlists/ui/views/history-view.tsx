import { HistoryVideosSection } from "../sections/history-videos-section";

export const HistoryView = () => {
  return (
    <div className="max-w-screen-md mx-auto mb-14 px-4 sm:px-6 pt-5 flex flex-col gap-y-6">
      <div className="pb-4 border-b border-border">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass mb-1">
          Screening Log
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
          Watch History
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Reels you have screened recently
        </p>
      </div>
      <HistoryVideosSection />
    </div>
  );
};
