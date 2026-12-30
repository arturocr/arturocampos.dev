import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import type { CalculatorData } from '../types';
import { getDeductions, parseAmount } from './tax-calculator.ts';

const { config, tracts }: CalculatorData = JSON.parse(
  readFileSync(
    new URL('../data/calculator-config.json', import.meta.url),
    'utf8'
  )
);

const deductionsFor = (
  salary: number,
  family: { children?: number; hasSpouse?: boolean } = {}
) => getDeductions({ salary, config, tracts, ...family });

test('tracts cover every salary without gaps or overlaps', () => {
  assert.equal(tracts[0].from, 0);
  assert.equal(tracts.at(-1)?.to, null);
  tracts.slice(1).forEach((tract, i) => assert.equal(tract.from, tracts[i].to));
});

test('salaries up to the exempt amount pay no income tax', () => {
  assert.equal(deductionsFor(0).incomeTax, 0);
  assert.equal(deductionsFor(923000).incomeTax, 0);
});

// https://www.larepublica.net/impuesto-sobre-la-renta-2027-vea-cuanto-le-tocara-pagar/
test('matches the published example for a 1.5 million salary', () => {
  const { incomeTax, tracts: result } = deductionsFor(1500000);
  assert.deepEqual(
    result.map(({ deductible }) => deductible),
    [0, 43100, 21900, 0, 0]
  );
  assert.equal(incomeTax, 65000);
});

test('the last tract has no upper limit', () => {
  assert.equal(deductionsFor(4753000).incomeTax, 671750);
  assert.equal(deductionsFor(6000000).incomeTax, 983500);
});

test('family credits reduce the income tax', () => {
  const family = { children: 2, hasSpouse: true };
  const before = deductionsFor(1500000);
  const after = deductionsFor(1500000, family);
  assert.equal(after.familyCredits, 6040);
  assert.equal(before.total - after.total, 6040);
  assert.equal(after.netSalary - before.netSalary, 6040);
});

test('family credits never take the income tax below zero', () => {
  const family = { children: 3, hasSpouse: true };
  assert.equal(deductionsFor(900000, family).familyCredits, 0);
  const { familyCredits, incomeTax, socialSecurity, total } = deductionsFor(
    930000,
    family
  );
  assert.equal(incomeTax, 700);
  assert.equal(familyCredits, 700);
  assert.equal(total, socialSecurity);
});

test('an empty salary retains 0%', () => {
  assert.equal(deductionsFor(0).percentageRetained, 0);
});

test('parseAmount treats empty, invalid and negative values as 0', () => {
  for (const value of ['', '-', 'abc', '-500', undefined, NaN, Infinity, -1]) {
    assert.equal(parseAmount(value), 0);
  }
  assert.equal(parseAmount('445.49'), 445.49);
  assert.equal(parseAmount(445.49), 445.49);
});
