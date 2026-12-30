'use client';

import { useState } from 'react';

import useTranslation from '@/i18n/useTranslation';
import { getDeductions, parseAmount } from '@/lib/tax-calculator';
import { currencyFormatter } from '@/lib/util';
import CurrencySelect from './currency-select';
import NumberField from './number-field';
import Sidebar from './sidebar';
import Tracts from './tracts';
import useExchangeRate from './use-exchange-rate';
import useSharedSalary from './use-shared-salary';
import type { CalculatorConfig, SalaryCurrency, Tract } from '../../types';

interface CalculatorProps {
  config: CalculatorConfig;
  salaryCurrencies: SalaryCurrency[];
  tracts: Tract[];
}

const Calculator = ({ config, salaryCurrencies, tracts }: CalculatorProps) => {
  const { t } = useTranslation();
  const {
    currency: salaryCurrency,
    input,
    setCurrency: setSalaryCurrency,
    setInput: setSalaryInput,
  } = useSharedSalary(salaryCurrencies[0].value);
  const salaryInput = input ?? '';
  // `null` until the user types a rate, so theirs always wins over the fetched one
  const [rateInput, setRateInput] = useState<string | null>(null);
  const [childrenInput, setChildrenInput] = useState('');
  const [hasSpouse, setHasSpouse] = useState(false);

  const { isUnavailable, rate: fetchedRate } = useExchangeRate();

  const isInColones = salaryCurrency === 'CRC';
  const exchangeRate =
    rateInput === null ? fetchedRate : parseAmount(rateInput);
  const isRateUnavailable = !isInColones && rateInput === null && isUnavailable;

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
      <div className='grid gap-8 my-6 md:grid-cols-2 md:items-start'>
        <div>
          <div className='space-y-3'>
            <NumberField
              addon={
                <CurrencySelect
                  currencies={salaryCurrencies}
                  onChange={setSalaryCurrency}
                  value={salaryCurrency}
                />
              }
              error={t('invalid-salary')}
              id='salary'
              label={t('your-salary')}
              onChange={setSalaryInput}
              symbol={getCurrencySymbol(salaryCurrency)}
              value={salaryInput}
            />
            <NumberField
              className={isInColones ? 'hidden' : undefined}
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
          <fieldset className='mt-6'>
            <legend className='text-sm font-medium text-gray-700'>
              {t('family-credits')}
            </legend>
            <div className='mt-2 space-y-2'>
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
              <div>
                <label className='inline-flex items-center py-2 text-sm text-gray-700'>
                  <input
                    checked={hasSpouse}
                    className='mr-2 border-gray-300 rounded text-secondary focus:ring-secondary'
                    id='spouse'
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
        </div>
        <Sidebar
          deductions={deductions}
          salary={salary}
          showFamilyCredits={hasSpouse || parseAmount(childrenInput) >= 1}
          socialSecurityTax={config.socialSecurityTax}
        />
      </div>
      <Tracts tracts={deductions.tracts} />
    </>
  );
};

export default Calculator;
