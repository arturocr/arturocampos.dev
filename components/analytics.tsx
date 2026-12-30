'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

import { pageview } from '@/lib/gtag';

export default function Analytics() {
  const pathname = usePathname();

  // `pathname` is an intentional trigger: send a pageview on every navigation.
  useEffect(() => {
    pageview(window.location.href, document.title);
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [pathname]);

  return null;
}
