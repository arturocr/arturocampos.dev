import type { Metadata } from 'next';

import BlogPost from '@/components/blog-post';
import Heading from '@/components/heading';
import Pagination from '@/components/pagination';
import { getTranslation } from '@/i18n/getTranslation';
import { ogImage, siteBaseUrl } from '@/lib/constants';
import { getSortedPostsData } from '@/lib/content';
import { getLocalizedPath } from '@/lib/util';

const postsPerPage = 10;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const pageTitle = `${t('blog')} - Arturo Campos`;
  const description = t('blog-description');
  const path = getLocalizedPath(locale, '/blog');
  const url = `${siteBaseUrl}${path}`;
  return {
    title: t('blog'),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description,
      images: [ogImage],
      url,
      locale,
    },
  };
}

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { locale } = await params;
  const { page } = await searchParams;
  const { t } = getTranslation(locale);
  const allPostsData = getSortedPostsData({ locale });
  const currentPage = parseInt(page || '1', 10);
  const numPages = Math.ceil(allPostsData.length / postsPerPage);
  const pagedPosts = allPostsData.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  return (
    <>
      <Heading>{t('blog')}</Heading>
      <p className='mt-3 max-w-prose text-pretty'>{t('blog-description')}.</p>
      {pagedPosts.length ? (
        <div className='mt-8'>
          {pagedPosts.map((post, index) => {
            const isNewest = currentPage === 1 && index === 0;
            return (
              <BlogPost
                className={isNewest ? 'mb-10' : 'py-6 border-t border-gray-200'}
                key={post.slug}
                layout={isNewest ? 'feature' : 'row'}
                locale={locale}
                post={post}
                preloadImage={isNewest}
              />
            );
          })}
        </div>
      ) : (
        <>
          <p className='my-6'>{t('no-blog-posts')}</p>
          <p className='text-center text-7xl'>
            <span aria-label={t('sorry')} role='img'>
              😬
            </span>
          </p>
        </>
      )}
      <Pagination currentPage={currentPage} numPages={numPages} />
    </>
  );
}
