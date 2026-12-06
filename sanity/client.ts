import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

export const client = createClient({
  projectId: projectId || "missing",
  dataset,
  apiVersion,
  useCdn: false,
});

const builder = createImageUrlBuilder({ projectId: projectId || "missing", dataset });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const urlFor = (source: any) => builder.image(source);

/** Dohvata podatke iz Sanity-ja; ako nije podešen ili javi grešku vraća null. */
export async function sanityFetch<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch<T>(query, {}, { next: { revalidate: 60, tags: ["sanity"] } });
  } catch (e) {
    console.error("Sanity fetch nije uspeo:", e);
    return null;
  }
}
