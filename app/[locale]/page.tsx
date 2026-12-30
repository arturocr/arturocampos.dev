import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';

import BlogPost from '@/components/blog-post';
import MDXComponents from '@/components/mdx-components';
import PostViews from '@/components/post-views';
import SalaryPreview from '@/components/tax-calculator/salary-preview';
import { getTranslation } from '@/i18n/getTranslation';
import { getAlternates } from '@/lib/alternates';
import { ogImage } from '@/lib/constants';
import {
  getContentOrNotFound,
  getData,
  getSortedPostsData,
} from '@/lib/content';
import { mdxOptions } from '@/lib/mdx';
import { getLocalizedPath } from '@/lib/util';
import type { CalculatorData } from '../../types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { frontMatter } = getContentOrNotFound({
    slug: 'index',
    locale,
    type: 'content',
  });
  const alternates = getAlternates(locale, '/');
  return {
    description: frontMatter.description,
    alternates,
    openGraph: {
      description: frontMatter.description,
      images: [ogImage],
      locale,
      url: alternates.canonical,
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { content, frontMatter } = getContentOrNotFound({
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
  const [newestPost, ...otherPosts] = getSortedPostsData({ locale }).slice(
    0,
    3
  );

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
      {newestPost && (
        <section className='mt-12'>
          <h2 className='mb-6 text-3xl font-bold tracking-tight text-primary'>
            {t('latest-posts')}
          </h2>
          <BlogPost
            headingLevel='h3'
            layout='feature'
            locale={locale}
            post={newestPost}
          />
          <div className='grid gap-8 mt-10 md:grid-cols-2'>
            {otherPosts.map(post => (
              <BlogPost
                headingLevel='h3'
                key={post.slug}
                layout='card'
                locale={locale}
                post={post}
                showDescription={false}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
