"use client";

import { useState } from "react";

export function ContactForm({ services, email }: { services: string[]; email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("file");
    if (file instanceof File && file.size > 4 * 1024 * 1024) {
      setStatus("error");
      setError("Fajl je prevelik (najviše 4 MB). Veće fajlove pošaljite na e-mail.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Slanje nije uspelo.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Slanje nije uspelo.");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="card border-gold-300 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-2xl text-gold-600">✓</div>
        <h3 className="text-3xl">Hvala! Upit je uspešno poslat.</h3>
        <p className="mt-3 text-sm text-ink/75">Javićemo vam se na unetu e-mail adresu u najkraćem mogućem roku.</p>
        <button className="btn-outline mt-6" onClick={() => setStatus("idle")}>Pošalji novi upit</button>
      </div>
    );
  }

  const label = "mb-1.5 block text-sm font-medium text-rose-800";
  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 md:p-8" noValidate={false}>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Ime i prezime *</label>
          <input id="name" name="name" required minLength={2} autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="email" className={label}>E-mail adresa *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="service" className={label}>Vrsta usluge</label>
          <select id="service" name="service" defaultValue="" className="field">
            <option value="">Izaberite uslugu…</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
            <option value="Ostalo / nisam siguran/na">Ostalo / nisam siguran/na</option>
          </select>
        </div>
        <div>
          <label htmlFor="deadline" className={label}>Rok do kojeg vam je potrebno</label>
          <input id="deadline" name="deadline" type="date" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="message" className={label}>Opis zahteva *</label>
        <textarea id="message" name="message" required minLength={10} rows={6} className="field" placeholder="Opišite šta vam je potrebno: tema, broj strana, zahtevi profesora…" />
      </div>
      <div>
        <label htmlFor="file" className={label}>Dokument ili fotografija (opciono)</label>
        <input id="file" name="file" type="file" accept=".pdf,.doc,.docx,.pptx,.txt,.jpg,.jpeg,.png,.webp" className="field file:mr-4 file:rounded-full file:border-0 file:bg-champagne file:px-4 file:py-1.5 file:text-sm file:text-rose-800" />
        <p className="mt-1 text-xs text-ink/60">Najviše 4 MB. Veće fajlove pošaljite na {email}.</p>
      </div>
      {/* Honeypot – ne popunjavati */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <p className="text-xs text-ink/60">
        Slanjem upita prihvatate <a href="/politika-privatnosti" className="underline">politiku privatnosti</a>.
      </p>
      {status === "error" && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-gold w-full disabled:opacity-60 md:w-auto">
        {status === "sending" ? "Slanje…" : "Pošalji upit"}
      </button>
    </form>
  );
}
