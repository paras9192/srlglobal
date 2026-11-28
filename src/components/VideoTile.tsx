"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

export type Video = { title: string; src: string; poster: string; duration?: string };

/**
 * Portrait video tile. `ambient` plays a short muted clip on loop straight away;
 * otherwise the poster shows with a play button and the video plays inline (with controls) on tap.
 * The <video> is always mounted and play() is called inside the tap handler, which iOS Safari
 * requires for playback with sound.
 */
export function VideoTile({ title, src, poster, duration, ambient = false, className = "" }: Video & { ambient?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  if (ambient)
    return (
      <figure className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-p900 ${className}`}>
        <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" aria-label={title} />
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 bg-gradient-to-t from-p900/85 to-transparent p-3 pt-12 text-white sm:p-4 sm:pt-12">
          <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> From our floor
          </span>
          <span className="text-sm font-bold leading-snug sm:text-base">{title}</span>
        </figcaption>
      </figure>
    );

  const start = () => {
    setPlaying(true);
    ref.current?.play().catch(() => {});
  };

  return (
    <figure className={`group relative aspect-[3/4] overflow-hidden rounded-xl bg-p900 ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        preload="none"
        controls={playing}
        className="absolute inset-0 h-full w-full object-contain"
        aria-label={title}
      />
      {!playing && (
        <button type="button" onClick={start} className="absolute inset-0 block w-full text-left" aria-label={`Play video: ${title}`}>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-p900/85 via-p900/10 to-transparent" aria-hidden />
          <span className="absolute left-1/2 top-[42%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-p800 shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white sm:h-16 sm:w-16">
            <Play className="ml-0.5 h-5 w-5 sm:ml-1 sm:h-7 sm:w-7" fill="currentColor" />
          </span>
          {duration && <span className="absolute right-3 top-3 rounded-full bg-p900/55 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">{duration}</span>}
          <span className="absolute inset-x-3 bottom-3 text-sm font-bold leading-snug text-white sm:inset-x-4 sm:bottom-4 sm:text-base">{title}</span>
        </button>
      )}
    </figure>
  );
}
