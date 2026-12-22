"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { videos } from "@/content/showroom";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

/**
 * One screen, three films. Nothing is requested from YouTube (no poster, no script) until someone presses play;
 * then the player comes from youtube-nocookie.com.
 */
export function Films() {
  const [playing, setPlaying] = useState<string | null>(null);
  const player = useRef<HTMLIFrameElement>(null);
  const current = videos.find((v) => v.id === playing);

  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
      <div className="relative aspect-video overflow-hidden bg-slate-2 lg:col-span-8">
        {current ? (
          <iframe
            key={current.id}
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0`}
            title={current.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(videos[0].id)} aria-label={`Film abspielen: ${videos[0].title}`} className="film-screen group absolute inset-0 size-full cursor-pointer">
            <Photo media="showroom-nacht" alt="" sizes="(min-width: 1600px) 960px, (min-width: 1024px) 60vw, 90vw" className="size-full object-cover" position="42% 50%" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 flex size-20 items-center justify-center bg-brand text-on-brand lg:size-28">
              <svg viewBox="0 0 24 24" className="size-8 lg:size-10" focusable="false">
                <path d="M6 3.5v17L20.5 12 6 3.5Z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-col justify-between gap-8 lg:col-span-4">
        <ul className="border-t border-line">
          {videos.map((video) => {
            const active = video.id === playing;
            return (
              <li key={video.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setPlaying(video.id)}
                  aria-pressed={active}
                  className="film-item relative block w-full cursor-pointer py-5 text-left"
                >
                  <span aria-hidden="true" className={cn("film-mark absolute top-[1.85rem] left-0 size-2.5 bg-brand", active && "film-mark-on")} />
                  <span className={cn("film-label block", active && "film-label-on")}>
                    <span className="display block text-d4">{video.title}</span>
                    <span className="mt-1 block text-small text-muted">{video.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="text-small text-muted">
          Beim Abspielen wird der Film von YouTube geladen. Mehr dazu in der{" "}
          <Link href="/datenschutz/#youtube" className="link inline-block py-0.5 text-fg">
            Datenschutzerklärung
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
