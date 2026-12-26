import type { Metadata } from 'next';
import { DiscoverContent } from '@/components/browse/discover-content';

export const metadata: Metadata = {
  title: 'Discover',
  description:
    'Discover movies and TV shows by genre, release year, rating, and popularity on Movieplug.',
};

export default function DiscoverPage() {
  return <DiscoverContent />;
}
