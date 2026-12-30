import clsx from 'clsx';

import useTranslation from '@/i18n/useTranslation';
import { currencyFormatter } from '@/lib/util';
import type { TractWithDeductible } from '../../types';

interface TractsProps {
  tracts: TractWithDeductible[];
}

const Tracts = ({ tracts }: TractsProps) => {
  const { t } = useTranslation();

  return (
    <table className='w-full my-8 leading-tight table-auto'>
      <caption className='text-2xl font-bold leading-relaxed text-left text-primary'>
        {t('tracts')}*
      </caption>
      <tbody>
        {tracts.map(tract => (
          <tr
            key={tract.id}
            className={clsx(
              'border-t border-b border-gray-200 transition-colors',
              tract.deductible > 0 && 'bg-prism-regex/10'
            )}
          >
            <td className='py-3 pl-2 text-left'>
              {tract.from ? (
                <>
                  {t('from')}{' '}
                  <span className='font-mono whitespace-nowrap'>
                    {currencyFormatter(tract.from)}
                  </span>
                </>
              ) : null}{' '}
              {tract.to ? (
                <>
                  <span className={clsx(!tract.from && 'capitalize')}>
                    {t('up-to')}
                  </span>{' '}
                  <span className='font-mono whitespace-nowrap'>
                    {currencyFormatter(tract.to)}
                  </span>
                </>
              ) : null}
            </td>
            <td className='px-5 font-mono text-right'>{tract.percentage}%</td>
            <td className='pr-2 text-right'>
              <span className='font-mono'>
                {currencyFormatter(tract.deductible)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Tracts;
