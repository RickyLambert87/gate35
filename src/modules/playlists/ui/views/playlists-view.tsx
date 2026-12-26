"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PlaylistsSection } from "../sections/playlists-section";
import { PlaylistCreateModal } from "../components/playlist-create-modal";

export const PlaylistsView = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <div className="max-w-[1600px] mx-auto mb-14 px-4 sm:px-7 pt-5 flex flex-col gap-y-6">
      <PlaylistCreateModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
      />
      <div className="flex justify-between items-end gap-4 pb-4 border-b border-border flex-wrap">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
            Playlists
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Collections you have created
          </p>
        </div>
        <Button onClick={() => setCreateModalOpen(true)}>
          <PlusIcon className="size-4" />
          <span>New playlist</span>
        </Button>
      </div>
      <PlaylistsSection />
    </div>
  );
};
