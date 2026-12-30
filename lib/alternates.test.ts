import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getAlternates } from './alternates.ts';

const base = 'https://arturocampos.dev';

test('getAlternates links both languages and defaults to English', () => {
  assert.deepEqual(getAlternates('es', '/uses'), {
    canonical: `${base}/es/uses`,
    languages: {
      en: `${base}/uses`,
      es: `${base}/es/uses`,
      'x-default': `${base}/uses`,
    },
  });
});

test('getAlternates leaves out the trailing slash on the home pages', () => {
  assert.deepEqual(getAlternates('es', '/'), {
    canonical: `${base}/es`,
    languages: { en: base, es: `${base}/es`, 'x-default': base },
  });
});

test('getAlternates only links the languages a page exists in', () => {
  assert.deepEqual(getAlternates('es', '/blog/solo', ['es']), {
    canonical: `${base}/es/blog/solo`,
    languages: { es: `${base}/es/blog/solo` },
  });
});
