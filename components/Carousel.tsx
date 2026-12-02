"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  label: string;
  children: ReactNode;
}

const controlClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground transition-colors hover:bg-peach motion-reduce:transition-none";

export function Carousel({ label, children }: CarouselProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);

  const commitIndex = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(count - 1, next));
    indexRef.current = clamped;
    setIndex((current) => (current === clamped ? current : clamped));
  }, [count]);

  const scrollToIndex = useCallback(
    (next: number) => {
      const scroller = scrollerRef.current;
      if (!scroller || count === 0) return;
      const wrapped = ((next % count) + count) % count;
      const slide = scroller.children[wrapped] as HTMLElement | undefined;
      if (!slide) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const left =
        scroller.scrollLeft +
        (slide.getBoundingClientRect().left - scroller.getBoundingClientRect().left);
      scroller.scrollTo({
        left,
        behavior: reduce ? "auto" : "smooth",
      });
      commitIndex(wrapped);
    },
    [commitIndex, count],
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onScroll = () => {
      const scrollerLeft = scroller.getBoundingClientRect().left;
      let nearest = 0;
      let best = Number.POSITIVE_INFINITY;
      for (let i = 0; i < scroller.children.length; i++) {
        const child = scroller.children[i] as HTMLElement;
        const distance = Math.abs(child.getBoundingClientRect().left - scrollerLeft);
        if (distance < best) {
          best = distance;
          nearest = i;
        }
      }
      commitIndex(nearest);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [commitIndex]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const observer = new ResizeObserver(() => {
      const slide = scroller.children[indexRef.current] as HTMLElement | undefined;
      if (!slide) return;
      const left =
        scroller.scrollLeft +
        (slide.getBoundingClientRect().left - scroller.getBoundingClientRect().left);
      if (Math.abs(left - scroller.scrollLeft) < 1) return;
      scroller.scrollTo({ left, behavior: "auto" });
    });
    observer.observe(scroller);
    return () => observer.disconnect();
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(indexRef.current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(indexRef.current - 1);
    }
  }

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      data-carousel
      className="outline-none"
    >
      <span className="sr-only">Use the left and right arrow keys to change slides.</span>
      <div
        ref={scrollerRef}
        id="learning-tools-track"
        className="carousel-track flex overflow-x-auto"
      >
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            id={`learning-slide-${slideIndex + 1}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${count}`}
            data-slide={slideIndex + 1}
            className="carousel-slide w-full shrink-0 grow-0 basis-full"
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={controlClass}
            aria-label="Previous slide"
            aria-controls="learning-tools-track"
            onClick={() => scrollToIndex(indexRef.current - 1)}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            className={controlClass}
            aria-label="Next slide"
            aria-controls="learning-tools-track"
            onClick={() => scrollToIndex(indexRef.current + 1)}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {slides.map((_, slideIndex) => (
              <button
                key={slideIndex}
                type="button"
                aria-label={`Go to slide ${slideIndex + 1} of ${count}`}
                aria-current={slideIndex === index ? "true" : undefined}
                aria-controls={`learning-slide-${slideIndex + 1}`}
                className="inline-flex size-6 items-center justify-center"
                onClick={() => scrollToIndex(slideIndex)}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${slideIndex === index ? "bg-foreground" : "bg-foreground/30"}`}
                />
              </button>
            ))}
          </div>
          <p className="whitespace-nowrap text-sm tabular-nums text-muted" aria-live="polite" aria-atomic="true">
            {index + 1} / {count}
          </p>
        </div>
      </div>
    </div>
  );
}
