import type { ComponentPropsWithoutRef } from 'react';

import MDXComponents from './mdx-components';

// Lays out the /uses markdown as sections: each `##` title goes on the left
// with its list on the right. Items are written as `- **Name** note`.
const UsesComponents = {
  ...MDXComponents,
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      className='mt-10 text-2xl font-bold leading-tight tracking-tight text-primary md:mt-0 md:pt-8 md:pr-4 md:text-xl md:leading-snug md:border-t md:border-gray-200'
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => (
    <li className='py-3 text-pretty md:first:pt-0' {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p className='my-4 text-lg text-pretty md:mb-10 col-span-full' {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong
      className='block text-lg font-semibold leading-snug text-primary [&_a]:decoration-link/40 [&_a:hover]:decoration-current'
      {...props}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    // Safari stops announcing lists without bullets, unless they have the role
    <ul
      className='divide-y divide-gray-200 md:pt-8 md:pb-6 md:border-t md:border-gray-200'
      role='list'
      {...props}
    />
  ),
};

export default UsesComponents;
