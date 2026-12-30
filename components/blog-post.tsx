import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import PostViews from '@/components/post-views';
import PublishedDate from '@/components/published-date';
import { getLocalizedPath } from '@/lib/util';
import type { PostData } from '../types';

// card: image above the text; feature: large, image beside the text;
// row: compact, with a thumbnail
const layouts = {
  card: {
    article: 'flex flex-col gap-3',
    sizes: '(min-width: 700px) 460px, 100vw',
    title: 'text-xl',
  },
  feature: {
    article: 'grid gap-4 md:grid-cols-[3fr_2fr] md:gap-8 md:items-center',
    sizes: '(min-width: 700px) 460px, 100vw',
    title: 'text-2xl md:text-3xl',
  },
  row: {
    article:
      'grid grid-cols-[6rem_1fr] gap-4 items-start md:grid-cols-[12rem_1fr] md:gap-6',
    sizes: '(min-width: 700px) 192px, 96px',
    title: 'text-lg md:text-xl',
  },
};

interface BlogPostProps {
  className?: string;
  headingLevel?: 'h2' | 'h3';
  layout: keyof typeof layouts;
  locale: string;
  post: PostData;
  preloadImage?: boolean;
  showDescription?: boolean;
}

const BlogPost = ({
  className,
  headingLevel: Title = 'h2',
  layout,
  locale,
  post,
  preloadImage = false,
  showDescription = true,
}: BlogPostProps) => {
  const { date, description, image, title } = post.frontMatter;
  const path = getLocalizedPath(locale, `/blog/${post.slug}`);
  const styles = layouts[layout];

  return (
    <article className={clsx(styles.article, className)}>
      {image && (
        // The title links to the same place, so this one is only for pointers
        <Link aria-hidden='true' className='block' href={path} tabIndex={-1}>
          <Image
            alt=''
            className='object-cover w-full rounded-lg aspect-video'
            height={1080}
            preload={preloadImage}
            sizes={styles.sizes}
            src={image}
            width={1920}
          />
        </Link>
      )}
      <div>
        <Title
          className={clsx(
            'font-bold leading-snug tracking-tight text-balance',
            styles.title
          )}
        >
          <Link className='text-primary hover:text-link' href={path}>
            {title}
          </Link>
        </Title>
        <p className='flex flex-wrap mt-1 text-sm text-gray-600 gap-x-4'>
          <PublishedDate date={date} locale={locale} />
          <PostViews path={path} />
        </p>
        {showDescription && description && (
          <p
            className={clsx(
              'mt-2 text-pretty',
              layout === 'row' && 'hidden md:block'
            )}
          >
            {description}
          </p>
        )}
      </div>
    </article>
  );
};

export default BlogPost;
