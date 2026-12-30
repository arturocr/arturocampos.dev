import { refractor } from 'refractor/all';
import tsx from 'refractor/tsx';
import typescript from 'refractor/typescript';

// These grammars copy the JavaScript one, but get registered before `js-extras`
// extends it. Rebuild them so TypeScript blocks get the same detail as JS.
typescript(refractor);
tsx(refractor);

type Root = ReturnType<typeof refractor.highlight>;
type HastNode = Root['children'][number];
type HastElement = Extract<HastNode, { type: 'element' }>;
type NumberedNode = { node: HastNode; line: number };

const LANGUAGE_PREFIX = 'language-';

const getText = (node: HastNode): string => {
  if (node.type === 'text') return node.value;
  return 'children' in node ? node.children.map(getText).join('') : '';
};

/** Splits `javascript{1-2,5}` into its language and highlighted lines. */
const parseLanguage = (className: string) => {
  const [lang, range = ''] = className
    .slice(LANGUAGE_PREFIX.length)
    .toLowerCase()
    .split('{');
  const lines = range
    .replace('}', '')
    .split(',')
    .filter(Boolean)
    .flatMap(part => {
      const [start, end = start] = part.split('-').map(Number);
      return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    })
    .sort((a, b) => a - b);

  return { lang, lines };
};

/** Breaks multi-line JSX text into one token per line so lines can be marked. */
const splitPlainText = (nodes: HastNode[]): HastNode[] =>
  nodes.flatMap((node): HastNode[] => {
    if (node.type !== 'element') return [node];

    const className = node.properties.className;
    if (Array.isArray(className) && className.includes('plain-text')) {
      return getText(node)
        .split('\n')
        .flatMap((value, i): HastNode[] => [
          ...(i > 0 ? [{ type: 'text' as const, value: '\n' }] : []),
          { ...node, children: value ? [{ type: 'text', value }] : [] },
        ]);
    }

    return [
      {
        ...node,
        children: splitPlainText(
          node.children as HastNode[]
        ) as HastElement['children'],
      },
    ];
  });

/** Pairs each top-level node with the line it starts on. */
const numberLines = (nodes: HastNode[]): NumberedNode[] => {
  let line = 1;

  return nodes.flatMap((node): NumberedNode[] => {
    if (node.type !== 'text') {
      const start = line;
      line += getText(node).split('\n').length - 1;
      return [{ node, line: start }];
    }

    // Keep each line break at the end of the line it terminates.
    return node.value
      .split(/(?<=\n)/)
      .filter(Boolean)
      .map(value => {
        const start = line;
        if (value.endsWith('\n')) line += 1;
        return { node: { type: 'text', value }, line: start };
      });
  });
};

const markLines = (nodes: HastNode[], lines: number[]): HastNode[] => {
  const numbered = numberLines(splitPlainText(nodes));
  const result: HastNode[] = [];
  let i = 0;

  for (const line of lines) {
    while (i < numbered.length && numbered[i].line < line) {
      result.push(numbered[i++].node);
    }
    const children: HastNode[] = [];
    while (i < numbered.length && numbered[i].line === line) {
      children.push(numbered[i++].node);
    }
    result.push({
      type: 'element',
      tagName: 'div',
      properties: { className: ['mdx-marker'] },
      children: children as HastElement['children'],
    });
  }

  return result.concat(numbered.slice(i).map(({ node }) => node));
};

const highlightCode = (pre: HastElement, code: HastElement) => {
  const className = code.properties.className;
  const language = Array.isArray(className)
    ? className.map(String).find(name => name.startsWith(LANGUAGE_PREFIX))
    : undefined;
  if (!language) return;

  const { lang, lines } = parseLanguage(language);
  const { children } = refractor.highlight(getText(code), lang);
  const existing = Array.isArray(pre.properties.className)
    ? pre.properties.className
    : [];

  pre.properties.className = [...existing, `${LANGUAGE_PREFIX}${lang}`];
  code.children = (
    lines.length > 0 ? markLines(children, lines) : children
  ) as HastElement['children'];
};

/**
 * Highlights fenced code blocks with Prism. Lines listed in the fence, such as
 * ```js{1-2,5}, are wrapped in `.mdx-marker`.
 */
export default function rehypePrism() {
  const visit = (parent: Root | HastElement) => {
    for (const child of parent.children) {
      if (!('children' in child)) continue;
      if (
        child.type === 'element' &&
        child.tagName === 'code' &&
        parent.type === 'element' &&
        parent.tagName === 'pre'
      ) {
        highlightCode(parent, child);
      } else {
        visit(child as HastElement);
      }
    }
  };

  return visit;
}
