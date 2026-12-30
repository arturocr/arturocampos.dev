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

  const rows = [
    { label: t('gross-salary'), value: currencyFormatter(salary) },
    { label: t('income-taxes'), value: currencyFormatter(incomeTax) },
    ...(showFamilyCredits
      ? [
          {
            label: t('family-credits'),
            value: `${familyCredits > 0 ? '-' : ''}${currencyFormatter(familyCredits)}`,
          },
        ]
      : []),
    {
      label: `${t('ccss')} (${socialSecurityTax}%)`,
      value: currencyFormatter(socialSecurity),
    },
    { label: t('total-deductions'), value: currencyFormatter(total) },
    {
      label: t('percentage-retained'),
      value: `${percentageRetained > 0 ? '~' : ''}${percentageRetained.toFixed(2)}%`,
    },
  ];

  return (
    <div className='p-6 rounded-2xl bg-secondary/10'>
      <p className='text-sm font-medium'>{t('net-salary')}</p>
      <output
        className='block text-3xl font-bold tracking-tight break-words tabular-nums text-primary'
        htmlFor='salary currency exchangeRate children spouse'
      >
        {currencyFormatter(netSalary)}
      </output>
      <dl className='mt-4 text-sm'>
        {rows.map(({ label, value }) => (
          <div
            className='flex justify-between gap-4 py-2 border-t border-primary/15'
            key={label}
          >
            <dt>{label}</dt>
            <dd className='text-right tabular-nums'>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default Sidebar;
