import { VideosSection } from "../sections/videos-section";

export const StudioView = () => {
  return (
    <div className="max-w-[1440px] mx-auto flex flex-col gap-y-6 px-4 sm:px-7 pt-5 pb-12">
      <div className="pb-4 border-b border-border">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-brass mb-1.5">
          <span
            className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(232,93,42,0.7)]"
            aria-hidden="true"
          />
          <span>Gate 35 Studio · Editing Bay</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
          Channel Content
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your uploaded reels, track Mux encoding and captions, and launch AI helpers
        </p>
      </div>
      <VideosSection />
    </div>
  );
};
