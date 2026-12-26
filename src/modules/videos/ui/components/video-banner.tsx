import { AlertTriangleIcon } from "lucide-react";

import { VideoGetOneOutput } from "../../types";

interface VideoBannerProps {
  status: VideoGetOneOutput["muxStatus"];
}

export const VideoBanner = ({ status }: VideoBannerProps) => {
  if (status === "ready") return null;

  return (
    <div className="bg-brass/15 border-x border-b border-brass/35 py-3 px-4 rounded-b-sm flex items-center gap-2.5">
      <AlertTriangleIcon className="size-4 text-brass shrink-0" />
      <p className="font-mono text-xs md:text-[13px] font-medium text-brass line-clamp-1">
        This reel is still encoding via Mux — playback will appear shortly.
      </p>
    </div>
  );
};
