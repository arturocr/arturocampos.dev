import remarkCodeTitles from 'remark-code-titles';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

import rehypePrism from '@/lib/rehype-prism';

export const mdxOptions = {
  remarkPlugins: [remarkCodeTitles, remarkGfm] as any[],
  rehypePlugins: [
    [
      rehypeRaw,
      {
        passThrough: [
          'mdxJsxFlowElement',
          'mdxJsxTextElement',
          'mdxFlowExpression',
          'mdxTextExpression',
          'mdxjsEsm',
        ],
      },
    ],
    rehypePrism,
  ] as any[],
};
