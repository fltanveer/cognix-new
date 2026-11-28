import { SanityLive } from "@/sanity/live";

/** Publishing from the Studio triggers the live refresh straight away (see src/sanity/live.ts). */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SanityLive />
    </>
  );
}
