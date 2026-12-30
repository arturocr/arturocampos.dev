import { notFound } from 'next/navigation';

// The root layout lives in [locale], so unknown URLs have to match a route
// inside it to get the localized 404 page.
export default function CatchAllPage() {
  notFound();
}
