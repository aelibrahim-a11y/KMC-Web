/**
 * The photograph behind the Home hero, in the sizes kept in public/hero.
 * It is the largest thing on the first screen, so the browser is told about it
 * in the page <head> (see heroPreloadTags, used by scripts/prerender.mjs).
 *
 * Upright screens (phones, tablets held in portrait) get a tall crop centred on
 * the measuring staff; everything else gets the full frame at the width that
 * suits it.
 */
export const HERO_IMAGE = {
  alt: "Flood test on a flat roof: water held on the finished membrane by sandbags, with a measuring staff standing in it",
  portrait: {
    src: "/hero/flood-test-portrait-960.webp",
    media: "(max-aspect-ratio: 4/5)",
    width: 960,
    height: 1440,
  },
  landscape: {
    src: "/hero/flood-test-1600.webp",
    srcSet: "/hero/flood-test-1024.webp 1024w, /hero/flood-test-1600.webp 1600w, /hero/flood-test-2400.webp 2400w",
    sizes: "100vw",
    media: "not all and (max-aspect-ratio: 4/5)",
    width: 1600,
    height: 1073,
  },
} as const;

/** <link rel="preload"> tags for the hero photograph, one per crop. */
export function heroPreloadTags(): string[] {
  const { portrait, landscape } = HERO_IMAGE;
  return [
    `<link rel="preload" as="image" type="image/webp" href="${portrait.src}" media="${portrait.media}" fetchpriority="high" />`,
    `<link rel="preload" as="image" type="image/webp" imagesrcset="${landscape.srcSet}" imagesizes="${landscape.sizes}" media="${landscape.media}" fetchpriority="high" />`,
  ];
}
