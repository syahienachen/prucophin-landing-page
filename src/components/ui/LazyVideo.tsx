"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * A film that is fetched only when it is wanted.
 *
 * The film is the largest element on the page, so a film that arrives with the
 * first paint delays the very paint the browser is waiting for: on a phone the
 * hero film alone took longer to arrive than everything else on the first
 * screen put together.
 *
 * Two kinds of film live on this site, and they want opposite things.
 *
 * A film that is below the fold is never the largest paint, so it waits: it
 * starts when its tile comes near the viewport, and not one byte of it is
 * downloaded before that. A film that is the first thing on the screen is the
 * largest paint itself, and nothing waits for it — the page's largest paint
 * only happens once the film has arrived. Deferring it does not protect the
 * paint, it delays it: the browser cannot start the film until the page has
 * hydrated, and on a phone that is more than a second of the film's own
 * journey. That film is cut for streaming instead, so the browser can play it
 * from the first fraction of the file.
 *
 * The still frame is in the page from the start and carries the alt text, so
 * nothing is missing while the film is on its way.
 *
 * A visitor who prefers reduced motion reads the still frame instead, and the
 * film is never fetched for them.
 */

/** How far outside the viewport a tile still counts as wanted. */
const MARGIN = 200;

export function LazyVideo({
  src,
  type,
  poster,
  still,
  sizes,
  preloadStill = false,
  immediate = false,
  videoWidth,
  videoHeight,
}: {
  src: string;
  type: string;
  poster: string;
  still: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  sizes?: string;
  preloadStill?: boolean;
  immediate?: boolean;
  videoWidth?: number;
  videoHeight?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || immediate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;

    const isWanted = () => {
      const rect = video.getBoundingClientRect();
      return (
        rect.top < window.innerHeight + MARGIN &&
        rect.bottom > -MARGIN &&
        rect.left < window.innerWidth + MARGIN &&
        rect.right > -MARGIN
      );
    };

    const start = () => {
      if (cancelled) return;
      if (!isWanted()) return;
      if (video.querySelector("source")) return;

      const source = document.createElement("source");
      source.src = src;
      source.type = type;
      video.appendChild(source);
      video.load();

      const playing = video.play();
      if (playing) {
        playing.catch(() => {
          /* The still frame stays on the tile until the film can play. */
        });
      }
    };

    const visibility = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        visibility.disconnect();
        start();
      },
      { rootMargin: `${MARGIN}px` },
    );
    visibility.observe(video);

    /* A browser that never reports the intersection must not hold the film
       for ever. */
    const fallback = setTimeout(start, 3000);

    return () => {
      cancelled = true;
      visibility.disconnect();
      clearTimeout(fallback);
    };
  }, [immediate, src, type]);

  return (
    <>
      <video
        ref={videoRef}
        className="motion-loop absolute inset-0 h-full w-full object-contain"
        autoPlay
        muted
        loop
        playsInline
        preload={immediate ? "auto" : "none"}
        poster={poster}
        width={videoWidth}
        height={videoHeight}
        aria-hidden="true"
      >
        {immediate ? <source src={src} type={type} /> : null}
      </video>
      <Image
        className="motion-still absolute inset-0 h-full w-full object-contain"
        src={still.src}
        alt={still.alt}
        width={still.width}
        height={still.height}
        sizes={sizes}
        preload={preloadStill}
        fetchPriority={preloadStill ? "high" : undefined}
      />
    </>
  );
}
