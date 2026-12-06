import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "15vh auto", padding: 24 }}>
        <h1>Sanity nije podešen</h1>
        <p>
          Dodajte <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> u <code>.env.local</code> i restartujte server.
          Uputstvo je u README.md.
        </p>
      </div>
    );
  }
  return <NextStudio config={config} />;
}
