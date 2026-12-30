import type { CalculatorConfig, Deductions, Tract } from '../types';

interface DeductionsParams {
  children?: number;
  config: Pick<CalculatorConfig, 'socialSecurityTax' | 'taxCredits'>;
  hasSpouse?: boolean;
  salary: number;
  tracts: Tract[];
}

/** Reads a form value as an amount. Empty, invalid and negative values are 0. */
export const parseAmount = (value: string | number | undefined): number => {
  const amount = typeof value === 'string' ? parseFloat(value) : value;
  return amount && Number.isFinite(amount) ? Math.max(0, amount) : 0;
};

/** Tax for the part of the salary that falls inside the tract. */
export const getTractTax = (salary: number, tract: Tract): number =>
  (Math.max(0, Math.min(salary, tract.to ?? Infinity) - tract.from) *
    tract.percentage) /
  100;

/** Monthly deductions for a gross salary in colones. */
export const getDeductions = ({
  children = 0,
  config: { socialSecurityTax, taxCredits },
  hasSpouse = false,
  salary,
  tracts,
}: DeductionsParams): Deductions => {
  const tractsWithDeductible = tracts.map(tract => ({
    ...tract,
    deductible: getTractTax(salary, tract),
  }));
  const incomeTax = tractsWithDeductible.reduce(
    (total, { deductible }) => total + deductible,
    0
  );
  // Credits only reduce the tax, they are never paid out.
  const familyCredits = Math.min(
    incomeTax,
    children * taxCredits.child + (hasSpouse ? taxCredits.spouse : 0)
  );
  const socialSecurity = (salary * socialSecurityTax) / 100;
  const total = incomeTax - familyCredits + socialSecurity;

  return {
    familyCredits,
    incomeTax,
    netSalary: salary - total,
    percentageRetained: salary > 0 ? (total / salary) * 100 : 0,
    socialSecurity,
    total,
    tracts: tractsWithDeductible,
  };
};
