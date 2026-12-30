import Image from 'next/image';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';

import Heading from '@/components/heading';
import PostViews from '@/components/post-views';
import UsesComponents from '@/components/uses-components';
import Vimeo from '@/components/vimeo';
import YouTube from '@/components/youtube';
import { getTranslation } from '@/i18n/getTranslation';
import { getAlternates } from '@/lib/alternates';
import { monthOptions, ogImage } from '@/lib/constants';
import { getContent } from '@/lib/content';
import { mdxOptions } from '@/lib/mdx';
import { getLocalizedPath } from '@/lib/util';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const { frontMatter } = getContent({ slug: 'uses', locale, type: 'content' });
  const alternates = getAlternates(locale, '/uses');
  return {
    title: t('uses'),
    description: frontMatter.description,
    alternates,
    openGraph: {
      title: `${t('uses')} - Arturo Campos`,
      description: frontMatter.description,
      images: [ogImage],
      url: alternates.canonical,
      locale,
    },
  };
}

export default async function UsesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const { content, frontMatter } = getContent({
    slug: 'uses',
    locale,
    type: 'content',
  });

  return (
    <>
      <Heading>{frontMatter.title}</Heading>
      <div className='flex flex-wrap mt-3 text-sm text-gray-600 gap-x-4'>
        {frontMatter.updated && (
          <p>
            {t('updated')}{' '}
            <time dateTime={frontMatter.updated.toISOString().slice(0, 10)}>
              {frontMatter.updated.toLocaleDateString(locale, monthOptions)}
            </time>
          </p>
        )}
        <PostViews path={getLocalizedPath(locale, '/uses')} />
      </div>
      <div className='md:grid md:grid-cols-[13rem_1fr]'>
        <MDXRemote
          source={content}
          components={{
            ...UsesComponents,
            Image: Image as any,
            Vimeo: Vimeo as any,
            YouTube: YouTube as any,
          }}
          options={{ mdxOptions }}
        />
      </div>
    </>
  );
}
