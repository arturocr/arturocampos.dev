import fs from 'fs';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';
import path from 'path';
import { cache } from 'react';

import type { ContentResult, GetContentParams, PostData } from '../types';

// Directories used to read markdown files
const directories: Record<string, string> = {
  content: path.resolve(process.cwd(), 'data/content'),
  posts: path.resolve(process.cwd(), 'data/posts'),
};

// Returns a list of files in the directories and subdirectories
const getAllFileNames = (
  directoryPath: string,
  filesList: string[] = []
): string[] => {
  if (!fs.existsSync(directoryPath)) {
    return [];
  }
  const files = fs.readdirSync(directoryPath);
  files.forEach(file => {
    if (fs.statSync(`${directoryPath}/${file}`).isDirectory()) {
      filesList = getAllFileNames(`${directoryPath}/${file}`, filesList);
    } else {
      filesList.push(path.join(path.basename(directoryPath), '/', file));
    }
  });

  // Filter to include only *.mdx files
  const filteredList = filesList.filter(file => file.includes('.mdx'));
  return filteredList;
};

export const getData = (fileName: string): string => {
  const fullPath = path.resolve(process.cwd(), `data/${fileName}`);
  if (!fs.existsSync(fullPath)) {
    return '{}';
  }
  const fileContents = fs.readFileSync(fullPath, 'utf-8');
  return fileContents;
};

// Collects information from posts files and sorts them by date
export const getSortedPostsData = ({
  locale,
}: {
  locale: string;
}): PostData[] => {
  const directory = `${directories['posts']}/${locale}`;
  if (!fs.existsSync(directory)) {
    return [];
  }
  const allPostsData: PostData[] = fs.readdirSync(directory).map(p => {
    const fileContents = fs.readFileSync(path.join(directory, p), 'utf8');
    const frontMatter = matter(fileContents).data;
    return {
      slug: frontMatter.slug,
      frontMatter: frontMatter as PostData['frontMatter'],
    };
  });

  // Sorts posts by date
  return allPostsData.sort((a, b) => {
    if (a.frontMatter.date < b.frontMatter.date) {
      return 1;
    } else {
      return -1;
    }
  });
};

// Returns the list of slugs with corresponding locales
export const getAllPostSlugs = (): { locale: string; slug: string }[] => {
  const fileNames = getAllFileNames(directories.posts);

  return fileNames.map(fileName => ({
    slug: fileName.split('/')[1].replace(/\.mdx$/, ''),
    locale: fileName.split('/')[0],
  }));
};

// Returns the languages a post is available in
export const getPostLocales = (slug: string): string[] =>
  getAllPostSlugs()
    .filter(post => post.slug === slug)
    .map(post => post.locale);

// Return the raw content and front matter of a file given a slug,
// a locale and a type ('content' or 'posts')
export const getContent = cache(
  ({ slug, locale, type }: GetContentParams): ContentResult => {
    const fullPath = path.join(`${directories[type]}/${locale}`, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf-8');
    const { data, content } = matter(fileContents);

    return {
      content,
      frontMatter: data as ContentResult['frontMatter'],
    };
  }
);

// Same as getContent, but shows the 404 page when the file doesn't exist
export const getContentOrNotFound = (
  params: GetContentParams
): ContentResult => {
  try {
    return getContent(params);
  } catch {
    notFound();
  }
};
