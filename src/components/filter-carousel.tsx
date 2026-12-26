"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";

interface FilterCarouselProps {
  value?: string | null;
  isLoading?: boolean;
  onSelect: (value: string | null) => void;
  data: {
    value: string;
    label: string;
  }[];
}

export const FilterCarousel = ({
  value,
  onSelect,
  data,
  isLoading,
}: FilterCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="relative w-full border-b border-border pb-2.5">
      {/* Left warm obsidian fade */}
      <div
        className={cn(
          "absolute left-11 top-0 bottom-2.5 w-12 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none",
          current === 1 && "hidden"
        )}
      />

      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full px-11"
      >
        <CarouselContent className="-ml-2">
          {!isLoading && (
            <CarouselItem className="pl-2 basis-auto">
              <button
                type="button"
                onClick={() => onSelect(null)}
                aria-pressed={!value}
                className={cn(
                  "relative min-h-10 px-3.5 rounded-sm text-sm font-medium whitespace-nowrap border transition-colors",
                  !value
                    ? "bg-card text-foreground border-border-strong font-semibold after:content-[''] after:absolute after:left-2 after:right-2 after:-bottom-[11px] after:h-[2px] after:bg-primary"
                    : "bg-transparent text-muted-foreground border-transparent hover:bg-card hover:text-foreground"
                )}
              >
                All
              </button>
            </CarouselItem>
          )}
          {isLoading &&
            Array.from({ length: 14 }).map((_, index) => (
              <CarouselItem key={index} className="pl-2 basis-auto">
                <Skeleton className="rounded-sm h-10 w-[104px]" />
              </CarouselItem>
            ))}
          {!isLoading &&
            data.map((item) => {
              const isSelected = value === item.value;
              return (
                <CarouselItem key={item.value} className="pl-2 basis-auto">
                  <button
                    type="button"
                    onClick={() => onSelect(item.value)}
                    aria-pressed={isSelected}
                    className={cn(
                      "relative min-h-10 px-3.5 rounded-sm text-sm font-medium whitespace-nowrap border transition-colors",
                      isSelected
                        ? "bg-card text-foreground border-border-strong font-semibold after:content-[''] after:absolute after:left-2 after:right-2 after:-bottom-[11px] after:h-[2px] after:bg-primary"
                        : "bg-transparent text-muted-foreground border-transparent hover:bg-card hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </button>
                </CarouselItem>
              );
            })}
        </CarouselContent>
        <CarouselPrevious className="left-0 z-20 rounded-sm h-9 w-9 border-border bg-background text-muted-foreground hover:border-brass/40 hover:bg-card hover:text-foreground" />
        <CarouselNext className="right-0 z-20 rounded-sm h-9 w-9 border-border bg-background text-muted-foreground hover:border-brass/40 hover:bg-card hover:text-foreground" />
      </Carousel>

      {/* Right warm obsidian fade */}
      <div
        className={cn(
          "absolute right-11 top-0 bottom-2.5 w-12 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none",
          current === count && "hidden"
        )}
      />
    </div>
  );
};
