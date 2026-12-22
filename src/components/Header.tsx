"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, UTILITY_NAV, LOCATIONS, SITE, MARQUEE } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-cream">
      {/* One EKG trace, reused by every marquee item via <use>: the markup is repeated
          8 times and inlining the paths each time bloated every page's HTML. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <symbol id="ekg" viewBox="0 0 56 20" fill="none">
          <path className="ekg-base" d="M0 12h16l3-4 3 4h3l3 6 4-17 4 14 3-3h17" />
          <path className="ekg-pulse" pathLength="100" d="M0 12h16l3-4 3 4h3l3 6 4-17 4 14 3-3h17" />
        </symbol>
      </svg>
      <div className="marquee border-b border-rule bg-cream-2 py-2 font-serif text-[1.05rem] italic text-navy">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className="m-0 flex shrink-0 list-none items-center p-0">
              {MARQUEE.map((m) => (
                <li key={m} className="mq-item">
                  <svg aria-hidden="true" className="ekg" viewBox="0 0 56 20"><use href="#ekg" /></svg>{m}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="bg-navy text-[.78rem] tracking-[.06em] text-[#f4eee0b8]">
        <div className="container-x flex min-h-8 flex-wrap items-center justify-center gap-x-5 gap-y-1 py-1 sm:justify-end">
          {UTILITY_NAV.map((u) => (
            <Link key={u.href} href={u.href} className="util-link uppercase">{u.label}</Link>
          ))}
          <span className="hidden sm:inline opacity-40">|</span>
          {LOCATIONS.slice(0, 2).map((l) => (
            <a key={l.id} href={l.phoneHref} className="util-link whitespace-nowrap"><span className="opacity-90">{l.shortName}</span> <strong className="font-semibold text-[#f4eee0]">{l.phone}</strong></a>
          ))}
        </div>
      </div>

      <div className="px-6 pb-[26px] pt-8 text-center">
        <Link href="/" aria-label="HeartCare4life home"><Image src="/images/heartcare4life-logo-160.png" alt="" width={160} height={152} unoptimized priority className="mx-auto mb-4 h-[72px] w-auto" /></Link>
        <p className="m-0 mb-2.5 text-[.69rem] uppercase tracking-[.34em] text-ink-subtle">heartcare4life.com</p>
        <Link href="/" className="font-serif text-[clamp(1.6rem,3vw,2.1rem)] font-medium uppercase tracking-[.14em] text-navy no-underline">HeartCare4life</Link>
        <p className="mt-3 text-[.72rem] uppercase tracking-[.22em] text-ink-subtle">
          Dr. Vimal Nanavati <span className="mx-2 opacity-90">·</span> {SITE.tagline}
        </p>
        <p className="mt-1.5 text-[.72rem] uppercase tracking-[.22em] text-ink-subtle">
          <Link href="/locations#south-san-diego" className="hover:text-navy">Bonita</Link>
          <span className="mx-2 opacity-90">·</span>
          <Link href="/locations#north-san-diego" className="hover:text-navy">San Diego</Link>
          <span className="mx-2 opacity-90">·</span>
          <Link href="/locations#poway" className="hover:text-navy">Poway</Link>
          <span className="mx-2 opacity-90">·</span>
          <Link href="/locations#northern-california" className="hover:text-navy">Redding, California</Link>
        </p>
      </div>

      <div className="navbar-blur sticky top-0 z-50 border-y border-rule">
        <div className="container-x relative flex min-h-[50px] items-center justify-center">
          <button
            className="-ml-2 flex h-11 w-11 cursor-pointer items-center justify-center text-navy lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </button>
          <nav aria-label="Primary" className="hidden lg:flex flex-wrap items-center justify-center gap-x-[30px]">
            {NAV.map((n) => (
              <div key={n.href} className="nav-item">
                <Link href={n.href} className="nav-top">{n.label}</Link>
                {n.children && (
                  <div className="nav-sub">
                    {n.children.map((c) => (
                      <Link key={c.href} href={c.href}>{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <AnimatePresence>
            {open && (
              <motion.nav
                aria-label="Mobile"
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-rule bg-cream p-6 lg:hidden"
              >
                {NAV.flatMap((n) => [n, ...(n.children ?? []).filter((c) => c.href !== n.href)]).map((n, i) => (
                  <Link key={n.href + i} href={n.href} onClick={() => setOpen(false)} className={`flex min-h-[44px] items-center text-[.8rem] font-semibold uppercase tracking-[.16em] ${"children" in n ? "text-navy" : "pl-4 text-ink-muted"}`}>{n.label}</Link>
                ))}
                {UTILITY_NAV.map((u) => (
                  <Link key={u.href} href={u.href} onClick={() => setOpen(false)} className="flex min-h-[44px] items-center text-[.8rem] font-semibold uppercase tracking-[.16em] text-navy">{u.label}</Link>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
