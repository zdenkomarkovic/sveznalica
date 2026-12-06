import Link from "next/link";
import { getSiteContent } from "@/lib/content";
import { FACEBOOK_URL } from "@/lib/default-content";
import { NAV } from "@/lib/nav";

export async function Footer() {
  const site = await getSiteContent();
  return (
    <footer className="mt-20 border-t border-gold-300/60 bg-blush-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl italic text-rose-800">Sveznalica</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            Akademska i obrazovna podrška studentima i učenicima. Poslujemo isključivo online.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Stranice</p>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-gold-600">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Kontakt</p>
          <ul className="space-y-2 text-sm">
            <li><a href={`mailto:${site.email}`} className="break-all hover:text-gold-600">{site.email}</a></li>
            <li>
              <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600">
                @{site.instagram}
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600">Facebook</a>
            </li>
            <li><Link href="/politika-privatnosti" className="hover:text-gold-600">Politika privatnosti</Link></li>
            <li><Link href="/uslovi-koriscenja" className="hover:text-gold-600">Uslovi korišćenja</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold-300/50 py-4 text-center text-xs text-ink/60">
        © {new Date().getFullYear()} Sveznalica. Sva prava zadržana. · Izrada sajta{" "}
        <a href="https://manikamwebsolutions.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600">
          Manikam Web Solutions
        </a>
      </div>
    </footer>
  );
}
