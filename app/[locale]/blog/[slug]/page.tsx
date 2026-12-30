import Image from 'next/image';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';

import Breadcrumbs from '@/components/breadcrumbs';
import GiscusComments from '@/components/giscus-comments';
import Heading from '@/components/heading';
import MDXComponents from '@/components/mdx-components';
import PostViews from '@/components/post-views';
import PublishedDate from '@/components/published-date';
import Vimeo from '@/components/vimeo';
import YouTube from '@/components/youtube';
import { getTranslation } from '@/i18n/getTranslation';
import { getAlternates } from '@/lib/alternates';
import { ogImage, siteBaseUrl } from '@/lib/constants';
import {
  getAllPostSlugs,
  getContentOrNotFound,
  getPostLocales,
} from '@/lib/content';
import { mdxOptions } from '@/lib/mdx';
import { getLocalizedPath } from '@/lib/util';

export async function generateStaticParams() {
  return getAllPostSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const { frontMatter } = getContentOrNotFound({
    slug,
    locale,
    type: 'posts',
  });
  const alternates = getAlternates(
    locale,
    `/blog/${slug}`,
    getPostLocales(slug)
  );
  const featuredImage = frontMatter.image
    ? `${siteBaseUrl}${frontMatter.image}`
    : `${siteBaseUrl}${ogImage.url}`;

  return {
    title: frontMatter.title,
    description: frontMatter.description,
    alternates,
    openGraph: {
      type: 'article',
      url: alternates.canonical,
      title: frontMatter.title,
      description: frontMatter.description,
      locale,
      images: [{ url: featuredImage, alt: frontMatter.title }],
      publishedTime: new Date(frontMatter.date).toISOString(),
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const { t } = getTranslation(locale);

  const { content, frontMatter } = getContentOrNotFound({
    slug,
    locale,
    type: 'posts',
  });

  const homePath = getLocalizedPath(locale, '/');
  const blogPath = getLocalizedPath(locale, '/blog');
  const { image: imagePath } = frontMatter;

  return (
    <>
      <Breadcrumbs
        label={t('breadcrumbs')}
        links={[
          { href: homePath, label: t('home') },
          { href: blogPath, label: t('blog') },
        ]}
      />
      <article>
        <Heading>{frontMatter.title}</Heading>
        <div className='flex flex-wrap mt-3 text-sm text-gray-600 gap-x-4'>
          <PublishedDate date={frontMatter.date} locale={locale} />
          <PostViews path={getLocalizedPath(locale, `/blog/${slug}`)} />
        </div>
        {imagePath ? (
          <div className='block mx-auto mt-6 max-w-media'>
            <Image
              alt={frontMatter.title}
              className='rounded-lg'
              height={1080}
              fetchPriority='high'
              preload
              src={imagePath as string}
              style={{ width: '100%', height: 'auto' }}
              width={1920}
            />
          </div>
        ) : null}
        <div className='mt-8 text-[1.0625rem] leading-[1.75] md:text-lg md:leading-[1.75]'>
          <MDXRemote
            source={content}
            components={{
              ...MDXComponents,
              Image: Image as any,
              Vimeo: Vimeo as any,
              YouTube: YouTube as any,
            }}
            options={{ mdxOptions }}
          />
        </div>
      </article>
      <GiscusComments locale={locale} />
    </>
  );
}
