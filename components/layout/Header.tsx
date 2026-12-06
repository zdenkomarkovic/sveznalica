"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-blush-200 bg-blush-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/brand-cover.jpg" alt="Sveznalica logo" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-[50%_45%] ring-1 ring-gold-400" />
          <span className="font-display text-2xl font-semibold italic text-rose-800">Sveznalica</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Glavna navigacija">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm tracking-wide transition-colors hover:text-gold-600 ${
                path === n.href && !n.href.includes("#") ? "font-semibold text-rose-800" : "text-ink/80"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/kontakt#upit" className="btn-gold !py-2 !px-5">Pošalji upit</Link>
        </nav>

        <button
          className="md:hidden rounded-lg border border-blush-300 p-2 text-rose-800"
          aria-label="Meni"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-blush-200 bg-white px-5 py-3 md:hidden" aria-label="Mobilna navigacija">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block py-3 text-base border-b border-blush-100 ${path === n.href && !n.href.includes("#") ? "font-semibold text-rose-800" : ""}`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/kontakt#upit" onClick={() => setOpen(false)} className="btn-gold mt-4 w-full">Pošalji upit</Link>
        </nav>
      )}
    </header>
  );
}
