import useTranslation from '@/i18n/useTranslation';
import { currencyFormatter } from '@/lib/util';
import type { Deductions } from '../../types';

interface SidebarProps {
  deductions: Deductions;
  salary: number;
  showFamilyCredits: boolean;
  socialSecurityTax: number;
}

const Sidebar = ({
  deductions,
  salary,
  showFamilyCredits,
  socialSecurityTax,
}: SidebarProps) => {
  const { t } = useTranslation();
  const {
    familyCredits,
    incomeTax,
    netSalary,
    percentageRetained,
    socialSecurity,
    total,
  } = deductions;

  return (
    <>
      <table className='w-full my-8 leading-tight table-auto'>
        <caption className='text-2xl font-semibold leading-relaxed text-left'>
          {t('details')}
        </caption>
        <tbody>
          <tr className='border-t border-gray-200'>
            <td className='py-2'>{t('gross-salary')}:</td>
            <td className='pr-2 font-mono text-right'>
              {currencyFormatter(salary)}
            </td>
          </tr>
          <tr className='border-t border-gray-200'>
            <td className='py-2'>{t('income-taxes')}:</td>
            <td className='pr-2 font-mono text-right'>
              {currencyFormatter(incomeTax)}
            </td>
          </tr>
          {showFamilyCredits && (
            <tr className='border-t border-gray-200'>
              <td className='py-2'>{t('family-credits')}:</td>
              <td className='pr-2 font-mono text-right'>
                {familyCredits > 0 ? '-' : ''}
                {currencyFormatter(familyCredits)}
              </td>
            </tr>
          )}
          <tr className='border-t border-gray-200'>
            <td className='py-2'>
              {t('ccss')} (
              <span className='p-1 font-mono bg-gray-200 rounded'>
                {socialSecurityTax}%
              </span>
              ):
            </td>
            <td className='pr-2 font-mono text-right'>
              {currencyFormatter(socialSecurity)}
            </td>
          </tr>
          <tr className='border-t border-gray-200'>
            <td className='py-2'>
              <strong>{t('total-deductions')}:</strong>
            </td>
            <td className='pr-2 font-mono text-right'>
              {currencyFormatter(total)}
            </td>
          </tr>
          <tr className='border-t border-gray-200'>
            <td className='py-2'>
              <strong>{t('net-salary')}:</strong>
            </td>
            <td className='pr-2 font-mono text-right'>
              {currencyFormatter(netSalary)}
            </td>
          </tr>
          <tr className='border-t border-b border-gray-200'>
            <td className='py-2'>
              <strong>{t('percentage-retained')}:</strong>
            </td>
            <td className='pr-2 font-mono text-right'>
              {percentageRetained > 0 ? '~' : ''}
              {percentageRetained.toFixed(2)}%
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default Sidebar;
