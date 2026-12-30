import Link from 'next/link';
import { locale as getLocale } from 'next/root-params';

import Heading from '@/components/heading';
import { getTranslation } from '@/i18n/getTranslation';
import { getLocalizedPath } from '@/lib/util';

export default async function NotFound() {
  const locale = (await getLocale()) ?? 'en';
  const { t } = getTranslation(locale);
  const links = [
    { label: t('home'), path: '/' },
    { label: t('blog'), path: '/blog' },
    { label: t('calculator'), path: '/projects/tax-calculator-crc' },
  ];

  return (
    <div className='md:pt-6'>
      <Heading>{t('not-found-heading')}</Heading>
      <p className='mt-4 text-lg text-pretty'>{t('not-found-content')}</p>
      <ul className='mt-4 space-y-3 text-lg'>
        {links.map(({ label, path }) => (
          <li key={path}>
            <Link
              className='font-medium underline decoration-current text-link hover:text-primary'
              href={getLocalizedPath(locale, path)}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
