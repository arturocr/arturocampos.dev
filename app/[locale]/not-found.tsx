import { locale as getLocale } from 'next/root-params';

import Heading from '@/components/heading';
import { getTranslation } from '@/i18n/getTranslation';

export default async function NotFound() {
  const { t } = getTranslation((await getLocale()) ?? 'en');

  return (
    <>
      <Heading>{t('error-heading')}</Heading>
      <p className='my-6'>{t('error-content')}.</p>
      <p className='text-center text-7xl'>
        <span aria-label={t('sorry')} role='img'>
          😵
        </span>
      </p>
    </>
  );
}
