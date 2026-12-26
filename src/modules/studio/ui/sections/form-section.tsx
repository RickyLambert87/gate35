"use client";

import { z } from "zod";
import Link from "next/link";
import { toast } from "sonner";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { Suspense, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorBoundary } from "react-error-boundary";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CopyCheckIcon,
  CopyIcon,
  Globe2Icon,
  ImagePlusIcon,
  Loader2Icon,
  LockIcon,
  MoreVerticalIcon,
  RotateCcwIcon,
  SparklesIcon,
  TrashIcon,
} from "lucide-react";

import { trpc } from "@/trpc/client";
import { Input } from "@/components/ui/input";
import { snakeCaseToTitle } from "@/lib/utils";
import { videoUpdateSchema } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Form,
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
  FormItem,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { APP_URL } from "@/constants";
import { THUMBNAIL_FALLBACK } from "@/modules/videos/constants";
import { VideoPlayer } from "@/modules/videos/ui/components/video-player";

import { ThumbnailUploadModal } from "../components/thumbnail-upload-modal";
import { ThumbnailGenerateModal } from "../components/thumbnail-generate-modal";

interface FormSectionProps {
  videoId: string;
}

export const FormSection = ({ videoId }: FormSectionProps) => {
  return (
    <Suspense fallback={<FormSectionSkeleton />}>
      <ErrorBoundary
        fallback={
          <div className="p-6 bg-card border border-status-error/40 border-t-[3px] border-t-status-error rounded-sm text-center">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-status-error mb-1">
              Studio Editor Error
            </p>
            <p className="text-sm text-muted-foreground">
              Unable to load reel details. Please refresh and try again.
            </p>
          </div>
        }
      >
        <FormSectionSuspense videoId={videoId} />
      </ErrorBoundary>
    </Suspense>
  );
};

export const FormSectionSkeleton = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-52" />
        </div>
        <Skeleton className="h-10 w-24" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="space-y-8 lg:col-span-3 bg-card border border-border rounded-sm p-6">
          <div className="space-y-2">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-[220px] w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-[88px] w-[158px]" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
        <div className="flex flex-col gap-y-6 lg:col-span-2">
          <div className="flex flex-col bg-card border border-border-strong rounded-sm overflow-hidden">
            <Skeleton className="aspect-video rounded-none" />
            <div className="p-4 space-y-5">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-20" />
                <Skeleton className="h-5 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-32" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-32" />
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-sm p-5 space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

const FormSectionSuspense = ({ videoId }: FormSectionProps) => {
  const router = useRouter();
  const utils = trpc.useUtils();

  const [thumbnailModalOpen, setThumbnailModalOpen] = useState(false);
  const [thumbnailGenerateModalOpen, setThumbnailGenerateModalOpen] = useState(false);

  const [video] = trpc.studio.getOne.useSuspenseQuery({ id: videoId });
  const [categories] = trpc.categories.getMany.useSuspenseQuery();

  const update = trpc.videos.update.useMutation({
    onSuccess: () => {
      utils.studio.getMany.invalidate();
      utils.studio.getOne.invalidate({ id: videoId });
      toast.success("Reel details updated");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  const remove = trpc.videos.remove.useMutation({
    onSuccess: () => {
      utils.studio.getMany.invalidate();
      toast.success("Reel removed");
      router.push("/studio");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  const revalidate = trpc.videos.revalidate.useMutation({
    onSuccess: () => {
      utils.studio.getMany.invalidate();
      utils.studio.getOne.invalidate({ id: videoId });
      toast.success("Reel revalidated with Mux");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  const generateDescription = trpc.videos.generateDescription.useMutation({
    onSuccess: () => {
      toast.success("AI description job started", {
        description: "This may take a moment while QStash processes the transcript.",
      });
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });
  const generateTitle = trpc.videos.generateTitle.useMutation({
    onSuccess: () => {
      toast.success("AI title job started", {
        description: "This may take a moment while QStash processes the transcript.",
      });
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  const restoreThumbnail = trpc.videos.restoreThumbnail.useMutation({
    onSuccess: () => {
      utils.studio.getMany.invalidate();
      utils.studio.getOne.invalidate({ id: videoId });
      toast.success("Original Mux thumbnail restored");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  const form = useForm<z.infer<typeof videoUpdateSchema>>({
    resolver: zodResolver(videoUpdateSchema),
    defaultValues: video,
  });

  const onSubmit = (data: z.infer<typeof videoUpdateSchema>) => {
    update.mutate(data);
  };

  const fullUrl = `${APP_URL}/videos/${videoId}`;
  const [isCopied, setIsCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(fullUrl);
    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  return (
    <>
      <ThumbnailGenerateModal
        open={thumbnailGenerateModalOpen}
        onOpenChange={setThumbnailGenerateModalOpen}
        videoId={videoId}
      />
      <ThumbnailUploadModal
        open={thumbnailModalOpen}
        onOpenChange={setThumbnailModalOpen}
        videoId={videoId}
      />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6 pb-4 border-b border-border">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass mb-1">
                Gate 35 Studio · Edit Reel
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
                Video Details
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Refine titles, programme notes, thumbnails, and visibility
              </p>
            </div>
            <div className="flex items-center gap-x-2">
              <Button type="submit" disabled={update.isPending || !form.formState.isDirty}>
                Save Changes
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" size="icon" aria-label="More reel actions">
                    <MoreVerticalIcon />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => revalidate.mutate({ id: videoId })}>
                    <RotateCcwIcon className="size-4 mr-2" />
                    Revalidate
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => remove.mutate({ id: videoId })}>
                    <TrashIcon className="size-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="space-y-6 lg:col-span-3 bg-card border border-border rounded-sm p-5 sm:p-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                          Title
                        </span>
                        <Button
                          size="sm"
                          variant="brass"
                          type="button"
                          className="min-h-8 h-8 px-2.5 font-mono text-[11px]"
                          onClick={() => generateTitle.mutate({ id: videoId })}
                          disabled={generateTitle.isPending || !video.muxTrackId}
                        >
                          {generateTitle.isPending ? (
                            <Loader2Icon className="size-3.5 animate-spin" />
                          ) : (
                            <SparklesIcon className="size-3.5" />
                          )}
                          <span>AI Title</span>
                        </Button>
                      </div>
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="bg-surface-sunken border-border-strong"
                        placeholder="Add a title to your reel"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                          Programme Notes
                        </span>
                        <Button
                          size="sm"
                          variant="brass"
                          type="button"
                          className="min-h-8 h-8 px-2.5 font-mono text-[11px]"
                          onClick={() => generateDescription.mutate({ id: videoId })}
                          disabled={generateDescription.isPending || !video.muxTrackId}
                        >
                          {generateDescription.isPending ? (
                            <Loader2Icon className="size-3.5 animate-spin" />
                          ) : (
                            <SparklesIcon className="size-3.5" />
                          )}
                          <span>AI Notes</span>
                        </Button>
                      </div>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        value={field.value ?? ""}
                        rows={9}
                        className="resize-none bg-surface-sunken border-border-strong"
                        placeholder="Add programme notes or description to your reel"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="thumbnailUrl"
                control={form.control}
                render={() => (
                  <FormItem>
                    <FormLabel className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      Thumbnail Frame
                    </FormLabel>
                    <FormControl>
                      <div className="p-0.5 border border-dashed border-brass/40 bg-surface-sunken rounded-sm relative h-[96px] w-[172px] group">
                        <Image
                          src={video.thumbnailUrl || THUMBNAIL_FALLBACK}
                          className="object-cover rounded-[2px]"
                          fill
                          alt="Thumbnail"
                        />
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              type="button"
                              size="icon"
                              aria-label="Thumbnail actions"
                              className="bg-[#0A0908]/85 hover:bg-[#0A0908] border border-border-strong absolute top-1.5 right-1.5 rounded-sm opacity-100 md:opacity-0 group-hover:opacity-100 duration-200 size-8 text-foreground"
                            >
                              <MoreVerticalIcon className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" side="right">
                            <DropdownMenuItem onClick={() => setThumbnailModalOpen(true)}>
                              <ImagePlusIcon className="size-4 mr-1" />
                              Upload custom frame
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => setThumbnailGenerateModalOpen(true)}
                            >
                              <SparklesIcon className="size-4 mr-1 text-brass" />
                              AI-generated frame
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => restoreThumbnail.mutate({ id: videoId })}
                            >
                              <RotateCcwIcon className="size-4 mr-1" />
                              Restore Mux frame
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      Category
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value ?? undefined}
                    >
                      <FormControl>
                        <SelectTrigger className="bg-surface-sunken border-border-strong">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-y-6 lg:col-span-2">
              <div className="flex flex-col bg-card border border-border-strong rounded-sm overflow-hidden h-fit">
                <div className="aspect-video bg-surface-sunken overflow-hidden relative">
                  <VideoPlayer
                    playbackId={video.muxPlaybackId}
                    thumbnailUrl={video.thumbnailUrl}
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col gap-y-5 border-t border-border">
                  <div className="flex flex-col gap-y-1">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#968D7F]">
                      Screening Link
                    </p>
                    <div className="flex items-center justify-between gap-x-2">
                      <Link prefetch href={`/videos/${video.id}`} className="min-w-0">
                        <p className="line-clamp-1 font-mono text-xs text-brass hover:underline">
                          {fullUrl}
                        </p>
                      </Link>
                      <Button
                        type="button"
                        variant="secondary"
                        size="icon"
                        aria-label="Copy screening link"
                        className="shrink-0 size-8"
                        onClick={onCopy}
                        disabled={isCopied}
                      >
                        {isCopied ? (
                          <CopyCheckIcon className="size-3.5 text-status-ready" />
                        ) : (
                          <CopyIcon className="size-3.5" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-y-1">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#968D7F]">
                      Mux Video Status
                    </p>
                    <p className="font-mono text-xs text-foreground">
                      {snakeCaseToTitle(video.muxStatus || "preparing")}
                    </p>
                  </div>

                  <div className="flex flex-col gap-y-1">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#968D7F]">
                      Subtitles Status
                    </p>
                    <p className="font-mono text-xs text-foreground">
                      {snakeCaseToTitle(video.muxTrackStatus || "no_subtitles")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-sm p-5">
                <FormField
                  control={form.control}
                  name="visibility"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                        Visibility
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value ?? undefined}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-surface-sunken border-border-strong">
                            <SelectValue placeholder="Select visibility" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="public">
                            <div className="flex items-center">
                              <Globe2Icon className="size-4 mr-2" />
                              Public
                            </div>
                          </SelectItem>
                          <SelectItem value="private">
                            <div className="flex items-center">
                              <LockIcon className="size-4 mr-2 text-brass" />
                              Private
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};
