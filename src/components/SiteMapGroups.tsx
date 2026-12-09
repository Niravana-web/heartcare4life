"use client";
// Client component: the RSC payload then carries only the {route, name} data instead
// of a second copy of ~200 rendered list items, keeping /site-map's HTML lean.
import Link from "next/link";

export default function SiteMapGroups({ groups }: { groups: [string, { route: string; name: string }[]][] }) {
  return (
    <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map(([g, items]) => (
        <section key={g}><h2 className="display mb-4 border-b border-ink pb-2 text-[1.5rem]">{g}</h2><ul className="sm-list">{items.map((i) => (<li key={i.route}><Link href={i.route}>{i.name}</Link></li>))}</ul></section>
      ))}
    </div>
  );
}
