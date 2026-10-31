'use client';

import { useState } from 'react';

/**
 * Small brand icon pulled from the Simple Icons CDN (each icon is served
 * pre-coloured in its own official brand colour, e.g. Python blue, Docker
 * blue, GitHub Actions black). Falls back to a quiet neutral dot if a slug
 * ever fails to resolve, so it never shows a broken-image glyph.
 */
export default function TechIcon({ slug }: { slug: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="h-4 w-4 rounded-full bg-burgundy/20 shrink-0" aria-hidden />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny 16px decorative brand mark, not a content image
    <img
      src={`https://cdn.simpleicons.org/${slug}`}
      alt=""
      aria-hidden
      width={16}
      height={16}
      loading="lazy"
      className="h-4 w-4 shrink-0 object-contain"
      onError={() => setFailed(true)}
    />
  );
}
