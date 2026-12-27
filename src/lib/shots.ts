/** Full-page screenshots are stored at 1280 px wide. Cards only need the 800 px sibling (`*-800.webp`). */
export function pageShot(src: string, h: number) {
  const compact = src.replace(/\.webp$/i, "-800.webp");
  return {
    src: compact,
    srcSet: `${compact} 800w, ${src} 1280w`,
    sizes: "(min-width: 1024px) 760px, 92vw",
    width: 800,
    height: Math.round((h * 800) / 1280),
  };
}
