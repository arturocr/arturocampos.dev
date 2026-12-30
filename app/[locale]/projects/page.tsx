import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

import Heading from '@/components/heading';
import PostViews from '@/components/post-views';
import { getTranslation } from '@/i18n/getTranslation';
import { getAlternates } from '@/lib/alternates';
import { ogImage } from '@/lib/constants';
import { getLocalizedPath } from '@/lib/util';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const alternates = getAlternates(locale, '/projects');
  const description = t('projects-description');

  return {
    title: t('projects'),
    description,
    alternates,
    openGraph: {
      title: `${t('projects')} - Arturo Campos`,
      description,
      images: [ogImage],
      locale,
      url: alternates.canonical,
    },
  };
}

export default async function Projects({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const calcPath = getLocalizedPath(locale, '/projects/tax-calculator-crc');

  return (
    <>
      <Heading>{t('projects')}</Heading>
      <div className='mt-3 text-sm text-gray-600'>
        <PostViews path={getLocalizedPath(locale, '/projects')} />
      </div>
      <article className='grid items-center gap-4 p-6 mt-8 rounded-2xl bg-secondary/10 md:grid-cols-[1fr_18rem] md:gap-8 md:p-8'>
        <div>
          <h2 className='text-3xl font-bold leading-tight tracking-tight text-primary'>
            <Link className='text-primary hover:text-link' href={calcPath}>
              {t('calculator')}
            </Link>
          </h2>
          <p className='mt-3 text-pretty'>{t('calculator-intro')}</p>
          <p className='mt-5'>
            <Link
              className='font-medium underline decoration-current text-link hover:text-primary'
              href={calcPath}
            >
              {t('open-calculator')}
            </Link>
          </p>
          <p className='mt-2 text-sm text-gray-600'>
            <PostViews path={calcPath} />
          </p>
        </div>
        {/* The title links to the same place, so this one is only for pointers */}
        <Link
          aria-hidden='true'
          className='block w-56 mx-auto md:w-72'
          href={calcPath}
          tabIndex={-1}
        >
          <Image
            alt=''
            // Lets the panel colour replace the white background
            className='w-full h-auto mix-blend-multiply'
            height={1134}
            preload
            sizes='(min-width: 700px) 288px, 224px'
            src='/images/calculator-logo.png'
            width={1134}
          />
        </Link>
      </article>
    </>
  );
}
