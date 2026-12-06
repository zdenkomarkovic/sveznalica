import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({ title: "Stranica nije pronađena", noIndex: true });

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="gold-text font-display text-8xl font-semibold">404</p>
      <h1 className="mt-2 text-3xl">Stranica nije pronađena</h1>
      <Link href="/" className="btn-gold mt-8">Vrati se na početnu</Link>
    </main>
  );
}
