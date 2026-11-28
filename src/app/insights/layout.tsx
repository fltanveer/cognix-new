import { SanityLive } from "@/sanity/live";

/**
 * <SanityLive /> refreshes Insights the moment a post is published. It ships the Sanity client (~50 kB gzipped),
 * so it is mounted only where Sanity content is shown (here and in the Studio), not on every page of the site.
 */
export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SanityLive />
    </>
  );
}
