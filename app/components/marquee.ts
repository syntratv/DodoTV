import type { CSSProperties } from 'react';

/** Style for an element with the `marquee` class (see globals.css). */
export const marqueeStyle = (from: string, to: string, seconds: number) =>
  ({
    '--marquee-from': from,
    '--marquee-to': to,
    '--marquee-duration': `${seconds}s`,
  }) as CSSProperties;
