import type { Metadata } from 'next';
import HomeClient, { type HomePost } from './HomeClient';
import { blogPosts } from '@/lib/blog';

// Server component: it reads the full blog data and passes the browser only what
// the three "latest guides" cards display.
const latestPosts: HomePost[] = [...blogPosts]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .filter((post, index, all) => all.findIndex((p) => p.slug === post.slug) === index)
  .slice(0, 3)
  .map(({ slug, title, excerpt, image, author }) => ({ slug, title, excerpt, image, author }));

// Declared here, not in the root layout, so other pages do not inherit it.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return <HomeClient latestPosts={latestPosts} />;
}
