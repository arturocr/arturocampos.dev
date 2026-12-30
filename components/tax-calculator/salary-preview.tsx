'use client';

import useTranslation from '@/i18n/useTranslation';
import { getDeductions, parseAmount } from '@/lib/tax-calculator';
import { currencyFormatter } from '@/lib/util';
import CurrencySelect from './currency-select';
import NumberField from './number-field';
import useExchangeRate from './use-exchange-rate';
import useSharedSalary from './use-shared-salary';
import type { CalculatorConfig, SalaryCurrency, Tract } from '../../types';

interface SalaryPreviewProps {
  config: CalculatorConfig;
  salaryCurrencies: SalaryCurrency[];
  tracts: Tract[];
}

// Shown until the user types, so the preview starts with a real result
const exampleSalaries: Record<string, string> = { CRC: '1500000', USD: '3000' };

const SalaryPreview = ({
  config,
  salaryCurrencies,
  tracts,
}: SalaryPreviewProps) => {
  const { t } = useTranslation();
  const {
    currency,
    input: salaryInput,
    setCurrency,
    setInput: setSalaryInput,
  } = useSharedSalary('CRC');

  const isInColones = currency === 'CRC';
  const { isUnavailable, rate } = useExchangeRate(!isInColones);
  const exchangeRate = isInColones ? 1 : rate;

  const salaryValue = salaryInput ?? exampleSalaries[currency] ?? '';
  const { incomeTax, netSalary, socialSecurity } = getDeductions({
    config,
    salary: parseAmount(salaryValue) * exchangeRate,
    tracts,
  });
  const format = (amount: number): string =>
    exchangeRate > 0 ? currencyFormatter(amount) : '—';

  return (
    <div>
      <NumberField
        addon={
          <CurrencySelect
            currencies={salaryCurrencies}
            onChange={setCurrency}
            value={currency}
          />
        }
        error={t('invalid-salary')}
        id='salary'
        label={t('your-salary')}
        onChange={setSalaryInput}
        symbol={
          salaryCurrencies.find(({ value }) => value === currency)?.symbol
        }
        value={salaryValue}
      />
      <p className='mt-5 text-sm font-medium'>{t('net-salary')}</p>
      <output
        className='block text-3xl font-bold tracking-tight tabular-nums text-primary'
        htmlFor='salary currency'
      >
        {format(netSalary)}
      </output>
      <dl className='grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 mt-3 text-sm'>
        <dt>{t('income-taxes')}</dt>
        <dd className='text-right tabular-nums'>{format(incomeTax)}</dd>
        <dt>{t('ccss')}</dt>
        <dd className='text-right tabular-nums'>{format(socialSecurity)}</dd>
      </dl>
      <div aria-live='polite'>
        {!isInColones && isUnavailable && (
          <p className='mt-3 text-sm text-red-700'>
            {t('exchange-rate-unavailable-preview')}
          </p>
        )}
      </div>
    </div>
  );
};

export default SalaryPreview;
