'use client';

// Evaluated in the browser so the footer year rolls over without a redeploy.
export default function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
