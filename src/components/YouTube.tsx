"use client";
// Client component so its markup is not duplicated in the RSC payload (text-to-HTML ratio).
// Shows YouTube's thumbnail and loads the player only on click: each embedded player
// costs ~1MB of script, which pushed the home and video pages over the blocking-time limit.
// Without JavaScript it is a plain link to the video.
// Styling lives in .yt (globals.css) so 15 embeds on /videos don't repeat long class lists.
import { useState } from "react";

export default function YouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="yt">
      {playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" autoFocus />
      ) : (
        <a href={`https://www.youtube.com/watch?v=${id}`} aria-label={`Play video: ${title}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); setPlaying(true); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" decoding="async" />
          <svg viewBox="0 0 68 48" aria-hidden="true"><rect width="68" height="48" rx="8" /><path d="M27 14v20l18-10z" /></svg>
        </a>
      )}
    </div>
  );
}
