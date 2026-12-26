import { UploadIcon } from "lucide-react";
import MuxUploader, {
  MuxUploaderDrop,
  MuxUploaderFileSelect,
  MuxUploaderProgress,
  MuxUploaderStatus,
} from "@mux/mux-uploader-react";

import { Button } from "@/components/ui/button";

interface StudioUploaderProps {
  endpoint?: string | null;
  onSuccess: () => void;
}

const UPLOADER_ID = "video-uploader";

export const StudioUploader = ({
  endpoint,
  onSuccess,
}: StudioUploaderProps) => {
  return (
    <div>
      <MuxUploader
        onSuccess={onSuccess}
        endpoint={endpoint}
        id={UPLOADER_ID}
        className="hidden group/uploader"
      />
      <MuxUploaderDrop
        muxUploader={UPLOADER_ID}
        className="group/drop rounded-sm border border-dashed border-brass/40 bg-surface-sunken p-8"
      >
        <div slot="heading" className="flex flex-col items-center gap-5">
          <div className="flex items-center justify-center rounded-sm border border-border-strong bg-card h-20 w-20">
            <UploadIcon className="size-8 text-brass group/drop-[&[active]]:animate-bounce transition-all duration-300" />
          </div>
          <div className="flex flex-col gap-1.5 text-center">
            <p className="text-sm font-medium text-foreground">
              Drag and drop video files to upload
            </p>
            <p className="font-mono text-xs text-[#968D7F]">
              Your videos will be private until you publish them
            </p>
          </div>
          <MuxUploaderFileSelect muxUploader={UPLOADER_ID}>
            <Button type="button" className="rounded-sm">
              Select files
            </Button>
          </MuxUploaderFileSelect>
        </div>
        <span slot="separator" className="hidden" />
        <MuxUploaderStatus muxUploader={UPLOADER_ID} className="text-sm font-mono text-brass" />
        <MuxUploaderProgress
          muxUploader={UPLOADER_ID}
          className="text-sm font-mono"
          type="percentage"
        />
        <MuxUploaderProgress muxUploader={UPLOADER_ID} type="bar" />
      </MuxUploaderDrop>
    </div>
  );
};
