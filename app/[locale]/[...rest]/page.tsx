import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getTranslation } from '@/i18n/getTranslation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { t } = getTranslation((await params).locale);
  return { title: t('not-found-heading') };
}

// The root layout lives in [locale], so unknown URLs have to match a route
// inside it to get the localized 404 page.
export default function CatchAllPage() {
  notFound();
}
