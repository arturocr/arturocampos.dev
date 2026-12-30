import type { Metadata } from 'next';

import BlogPost from '@/components/blog-post';
import Heading from '@/components/heading';
import Pagination from '@/components/pagination';
import { getTranslation } from '@/i18n/getTranslation';
import { getAlternates } from '@/lib/alternates';
import { ogImage } from '@/lib/constants';
import { getSortedPostsData } from '@/lib/content';
import { getLocalizedPath } from '@/lib/util';

const postsPerPage = 10;

const getPagination = (locale: string, page?: string) => {
  const posts = getSortedPostsData({ locale });
  const numPages = Math.max(1, Math.ceil(posts.length / postsPerPage));
  const currentPage = Math.min(
    Math.max(1, parseInt(page ?? '', 10) || 1),
    numPages
  );

  return { currentPage, numPages, posts };
};

interface BlogPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { currentPage } = getPagination(locale, (await searchParams).page);
  const { t } = getTranslation(locale);
  const pageTitle = `${t('blog')} - Arturo Campos`;
  const description = t('blog-description');
  const alternates = getAlternates(
    locale,
    currentPage > 1 ? `/blog?page=${currentPage}` : '/blog'
  );
  return {
    title: t('blog'),
    description,
    alternates,
    openGraph: {
      title: pageTitle,
      description,
      images: [ogImage],
      url: alternates.canonical,
      locale,
    },
  };
}

export default async function BlogPage({
  params,
  searchParams,
}: BlogPageProps) {
  const { locale } = await params;
  const { page } = await searchParams;
  const { t } = getTranslation(locale);
  const { currentPage, numPages, posts } = getPagination(locale, page);
  const pagedPosts = posts.slice(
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
      <Pagination
        currentPage={currentPage}
        label={t('pages')}
        numPages={numPages}
        path={getLocalizedPath(locale, '/blog')}
      />
    </>
  );
}
