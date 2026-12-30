import clsx from 'clsx';
import Link from 'next/link';
import { locale as getLocale } from 'next/root-params';

import Heading from '@/components/heading';
import RunawayWheel from '@/components/runaway-wheel';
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
      <Heading>{t('not-found-joke')}</Heading>
      <p className='mt-4 text-lg text-pretty'>{t('not-found-content')}</p>
      <ul className='flex flex-wrap gap-3 mt-6'>
        {links.map(({ label, path }, index) => (
          <li key={path}>
            <Link
              className={clsx(
                'flex items-center h-11 px-4 font-medium no-underline rounded-lg transition-colors',
                index === 0
                  ? 'text-white bg-primary hover:text-white hover:bg-primary/90'
                  : 'text-primary bg-secondary/10 hover:text-primary hover:bg-secondary/25'
              )}
              href={getLocalizedPath(locale, path)}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className='mt-10'>
        <RunawayWheel />
      </div>
    </div>
  );
}
