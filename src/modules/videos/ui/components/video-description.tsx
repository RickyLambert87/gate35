import { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface VideoDescriptionProps {
  compactViews: string;
  expandedViews: string;
  compactDate: string;
  expandedDate: string;
  description?: string | null;
}

export const VideoDescription = ({
  compactViews,
  expandedViews,
  compactDate,
  expandedDate,
  description,
}: VideoDescriptionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      onClick={() => setIsExpanded((current) => !current)}
      className="bg-card border border-border border-l-[3px] border-l-brass rounded-sm p-4 sm:p-5 cursor-pointer hover:bg-[#211E1A] transition-colors"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-foreground">
          <span>{isExpanded ? expandedViews : compactViews} views</span>
          <span className="text-[#968D7F]">·</span>
          <span>{isExpanded ? expandedDate : compactDate}</span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-xs text-brass">
          {isExpanded ? (
            <>
              Collapse notes <ChevronUpIcon className="size-3.5" />
            </>
          ) : (
            <>
              Expand notes <ChevronDownIcon className="size-3.5" />
            </>
          )}
        </span>
      </div>

      <p
        className={cn(
          "text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap",
          !isExpanded && "line-clamp-2"
        )}
      >
        {description || "No programme notes provided for this screening."}
      </p>
    </div>
  );
};
