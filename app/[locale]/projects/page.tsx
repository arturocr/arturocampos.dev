import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

import Heading from '@/components/heading';
import PostViews from '@/components/post-views';
import { getTranslation } from '@/i18n/getTranslation';
import { getLocalizedPath } from '@/lib/util';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  return { title: t('projects') };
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
      <article className='p-6 mt-8 rounded-2xl bg-secondary/10 md:p-8'>
        <h2 className='text-3xl font-bold leading-tight tracking-tight text-primary'>
          <Link className='text-primary hover:text-link' href={calcPath}>
            {t('calculator')}
          </Link>
        </h2>
        <p className='mt-3 text-pretty'>{t('calculator-intro')}</p>
        <p className='flex flex-wrap items-baseline mt-3 gap-x-4 gap-y-1'>
          <Link
            className='font-medium underline decoration-current text-link hover:text-primary'
            href={calcPath}
          >
            {t('open-calculator')}
          </Link>
          <span className='text-sm text-gray-600'>
            <PostViews path={calcPath} />
          </span>
        </p>
        <Image
          alt={t('calculator-screenshot-alt')}
          // Phones only have room for the result, on the right of the image
          className='object-cover object-right w-full h-auto mt-6 rounded-lg aspect-[8/7] md:aspect-auto'
          fetchPriority='high'
          height={706}
          preload
          sizes='(min-width: 700px) 704px, 200vw'
          src={`/images/projects/tax-calculator-${locale}.png`}
          width={1600}
        />
      </article>
      <article className='px-6 mt-10 md:px-8'>
        <h2 className='text-2xl font-bold leading-tight tracking-tight text-primary'>
          Irazu
        </h2>
        <p className='mt-3 text-pretty'>{t('irazu-description')}</p>
      </article>
    </>
  );
}
