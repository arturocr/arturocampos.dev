import useTranslation from '@/i18n/useTranslation';
import type { SalaryCurrency } from '../../types';

interface CurrencySelectProps {
  currencies: SalaryCurrency[];
  onChange: (value: string) => void;
  value: string;
}

const CurrencySelect = ({
  currencies,
  onChange,
  value,
}: CurrencySelectProps) => {
  const { t } = useTranslation();

  return (
    <div className='absolute inset-y-0 right-0 flex items-center'>
      <label htmlFor='currency' className='sr-only'>
        {t('currency')}
      </label>
      <select
        className='h-full py-0 pl-2 pr-8 text-gray-500 bg-transparent border-transparent rounded-md focus:ring-secondary focus:border-secondary'
        id='currency'
        name='currency'
        onChange={e => onChange(e.target.value)}
        value={value}
      >
        {currencies.map(currency => (
          <option key={currency.value} value={currency.value}>
            {currency.value}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CurrencySelect;
