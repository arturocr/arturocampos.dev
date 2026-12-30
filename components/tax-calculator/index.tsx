'use client';

import { useState } from 'react';
import useSWR from 'swr';

import useTranslation from '@/i18n/useTranslation';
import fetcher from '@/lib/fetcher';
import { getDeductions, parseAmount } from '@/lib/tax-calculator';
import { currencyFormatter } from '@/lib/util';
import NumberField from './number-field';
import Sidebar from './sidebar';
import Tracts from './tracts';
import type { CalculatorConfig, SalaryCurrency, Tract } from '../../types';

interface CalculatorProps {
  config: CalculatorConfig;
  salaryCurrencies: SalaryCurrency[];
  tracts: Tract[];
}

const Calculator = ({ config, salaryCurrencies, tracts }: CalculatorProps) => {
  const { t } = useTranslation();
  const [salaryInput, setSalaryInput] = useState('');
  const [salaryCurrency, setSalaryCurrency] = useState(
    salaryCurrencies[0].value
  );
  // `null` until the user types a rate, so theirs always wins over the fetched one
  const [rateInput, setRateInput] = useState<string | null>(null);
  const [childrenInput, setChildrenInput] = useState('');
  const [hasSpouse, setHasSpouse] = useState(false);

  const { data, error } = useSWR<{ compra: number }>(
    'https://tipodecambio.paginasweb.cr/api',
    fetcher,
    { revalidateOnFocus: false }
  );

  const isInColones = salaryCurrency === 'CRC';
  const fetchedRate = parseAmount(data?.compra);
  const exchangeRate =
    rateInput === null ? fetchedRate : parseAmount(rateInput);
  const isRateUnavailable =
    !isInColones &&
    rateInput === null &&
    fetchedRate === 0 &&
    Boolean(data || error);

  const salary = parseAmount(salaryInput) * (isInColones ? 1 : exchangeRate);
  const deductions = getDeductions({
    children: Math.floor(parseAmount(childrenInput)),
    config,
    hasSpouse,
    salary,
    tracts,
  });

  const getCurrencySymbol = (value: string): string =>
    salaryCurrencies.find(currency => currency.value === value)?.symbol ?? '';

  return (
    <>
      <div className='flex flex-col my-4 space-y-3 sm:flex-row sm:space-x-5 sm:space-y-0'>
        <NumberField
          addon={
            <div className='absolute inset-y-0 right-0 flex items-center'>
              <label htmlFor='currency' className='sr-only'>
                {t('currency')}
              </label>
              <select
                className='h-full py-0 pl-2 pr-8 text-gray-500 bg-transparent border-transparent rounded-md focus:ring-secondary focus:border-secondary'
                id='currency'
                name='currency'
                onChange={e => setSalaryCurrency(e.target.value)}
                value={salaryCurrency}
              >
                {salaryCurrencies.map(({ value }) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          }
          error={t('invalid-salary')}
          id='salary'
          label={t('your-salary')}
          onChange={setSalaryInput}
          symbol={getCurrencySymbol(salaryCurrency)}
          value={salaryInput}
        />
        <NumberField
          className={isInColones ? 'hidden sm:block sm:invisible' : undefined}
          error={t('invalid-exchange-rate')}
          id='exchangeRate'
          isValid={value => parseAmount(value) > 0}
          label={t('exchange-rate')}
          onChange={setRateInput}
          symbol={getCurrencySymbol('CRC')}
          value={rateInput ?? (fetchedRate ? String(fetchedRate) : '')}
        />
      </div>
      <div aria-live='polite'>
        {isRateUnavailable && (
          <p className='p-3 my-4 text-sm text-red-700 border border-red-600 rounded-md'>
            {t('exchange-rate-unavailable')}
          </p>
        )}
      </div>
      <fieldset className='my-4'>
        <legend className='text-sm font-medium text-gray-700'>
          {t('family-credits')}
        </legend>
        <div className='flex flex-col mt-2 space-y-3 sm:flex-row sm:space-x-5 sm:space-y-0'>
          <NumberField
            error={t('invalid-children')}
            hint={`${currencyFormatter(config.taxCredits.child)} ${t('credit-per-child')}`}
            id='children'
            label={t('children')}
            onChange={setChildrenInput}
            placeholder='0'
            step='1'
            value={childrenInput}
          />
          <div className='flex-1 sm:pt-6'>
            <label className='inline-flex items-center py-2 text-sm text-gray-700'>
              <input
                checked={hasSpouse}
                className='mr-2 border-gray-300 rounded text-secondary focus:ring-secondary'
                name='spouse'
                onChange={e => setHasSpouse(e.target.checked)}
                type='checkbox'
              />
              {t('spouse')} ({currencyFormatter(config.taxCredits.spouse)}{' '}
              {t('per-month')})
            </label>
          </div>
        </div>
      </fieldset>
      <Tracts tracts={deductions.tracts} />
      <Sidebar
        deductions={deductions}
        salary={salary}
        showFamilyCredits={hasSpouse || parseAmount(childrenInput) >= 1}
        socialSecurityTax={config.socialSecurityTax}
      />
    </>
  );
};

export default Calculator;
