"use client";
// Client component so its markup is not duplicated in the RSC payload (text-to-HTML ratio).
// Styling lives in .yt (globals.css) so 15 embeds on /videos don't repeat long class lists.
export default function YouTube({ id, title }: { id: string; title: string }) {
  return (
    <div className="yt">
      <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} title={title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
    </div>
  );
}
