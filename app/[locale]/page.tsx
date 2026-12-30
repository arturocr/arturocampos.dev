import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';

import MDXComponents from '@/components/mdx-components';
import PostViews from '@/components/post-views';
import PublishedDate from '@/components/published-date';
import ReadMore from '@/components/read-more';
import SalaryPreview from '@/components/tax-calculator/salary-preview';
import { getTranslation } from '@/i18n/getTranslation';
import { ogImage, siteBaseUrl } from '@/lib/constants';
import { getContent, getData, getSortedPostsData } from '@/lib/content';
import { mdxOptions } from '@/lib/mdx';
import { getLocalizedPath } from '@/lib/util';
import type { CalculatorData } from '../../types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { frontMatter } = getContent({
    slug: 'index',
    locale,
    type: 'content',
  });
  const path = getLocalizedPath(locale, '/');
  const url = `${siteBaseUrl}${path}`;
  return {
    description: frontMatter.description,
    alternates: { canonical: url },
    openGraph: {
      description: frontMatter.description,
      images: [ogImage],
      locale,
      url,
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { content, frontMatter } = getContent({
    slug: 'index',
    locale,
    type: 'content',
  });
  const { t } = getTranslation(locale);
  const { config, salaryCurrencies, tracts }: CalculatorData = JSON.parse(
    getData('calculator-config.json')
  );
  const calculatorPath = getLocalizedPath(
    locale,
    '/projects/tax-calculator-crc'
  );
  const latestPosts = getSortedPostsData({ locale }).slice(0, 3);

  return (
    <>
      <section className='grid items-center gap-6 md:grid-cols-[1fr_18rem] md:gap-12 md:pt-6'>
        <Image
          alt={t('photo-alt')}
          className='object-cover size-40 rounded-2xl md:order-last md:size-72'
          fetchPriority='high'
          height={800}
          preload
          sizes='(min-width: 700px) 288px, 160px'
          src='/images/arturo.jpg'
          width={800}
        />
        <div>
          <h1 className='text-4xl font-extrabold leading-none tracking-tight text-primary md:text-5xl'>
            {frontMatter.title}
          </h1>
          <div className='mt-5 text-pretty [&>p:first-child]:text-xl [&>p:first-child]:leading-relaxed'>
            <MDXRemote
              source={content}
              components={MDXComponents}
              options={{ mdxOptions }}
            />
          </div>
        </div>
      </section>
      <section
        aria-labelledby='calculator-heading'
        className='grid gap-8 p-6 mt-12 rounded-2xl bg-secondary/10 md:grid-cols-2 md:gap-12 md:p-8'
      >
        <div>
          <p className='mb-1 text-sm font-medium text-gray-600'>
            {t('featured-project')}
          </p>
          <h2
            className='text-3xl font-bold leading-tight tracking-tight text-primary'
            id='calculator-heading'
          >
            {t('calculator')}
          </h2>
          <p className='mt-3 text-pretty'>{t('calculator-intro')}</p>
          <p className='mt-5'>
            <Link
              className='font-medium underline decoration-current text-link hover:text-primary'
              href={calculatorPath}
            >
              {t('full-breakdown')}
            </Link>
          </p>
          <p className='mt-2 text-sm text-gray-600'>
            <PostViews path={calculatorPath} />
          </p>
        </div>
        <SalaryPreview
          config={config}
          salaryCurrencies={salaryCurrencies}
          tracts={tracts}
        />
      </section>
      {latestPosts.length > 0 && (
        <section className='mt-12'>
          <h2 className='mb-6 text-3xl font-bold tracking-tight text-primary'>
            {t('latest-posts')}
          </h2>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
            {latestPosts.map(post => {
              const postPath = getLocalizedPath(locale, `/blog/${post.slug}`);
              return (
                <article
                  key={post.slug}
                  className='flex flex-col gap-2 rounded-lg border border-gray-200 overflow-hidden'
                >
                  {post.frontMatter.image && (
                    <Link href={postPath} className='block'>
                      <Image
                        alt={post.frontMatter.title}
                        className='w-full object-cover'
                        height={630}
                        quality={75}
                        src={post.frontMatter.image}
                        width={1200}
                      />
                    </Link>
                  )}
                  <div className='flex flex-col gap-2 p-5 pt-3'>
                    <h3 className='text-lg font-semibold leading-snug'>
                      <Link
                        className='text-primary hover:text-link'
                        href={postPath}
                      >
                        {post.frontMatter.title}
                      </Link>
                    </h3>
                    <p className='flex items-center justify-between gap-3 text-sm text-gray-500'>
                      <PublishedDate
                        date={post.frontMatter.date}
                        locale={locale}
                      />
                      <PostViews path={postPath} />
                    </p>
                    {post.frontMatter.description && (
                      <p className='flex-1 text-sm text-gray-600'>
                        {post.frontMatter.description}
                      </p>
                    )}
                    <p className='mt-1 text-sm'>
                      <ReadMore
                        locale={locale}
                        title={post.frontMatter.title}
                        url={postPath}
                      />
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
