"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl">Došlo je do greške</h1>
      <p className="mt-2 text-ink/70">Nešto nije u redu. Pokušajte ponovo.</p>
      <button onClick={reset} className="btn-gold mt-8">Pokušaj ponovo</button>
    </main>
  );
}
