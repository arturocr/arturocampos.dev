import type { Metadata } from 'next';

import AdUnit from '@/components/ad-unit';
import Breadcrumbs from '@/components/breadcrumbs';
import DonateButton from '@/components/donate-button';
import Heading from '@/components/heading';
import PostViews from '@/components/post-views';
import Calculator from '@/components/tax-calculator';
import Disclaimer from '@/components/tax-calculator/disclaimer';
import { getTranslation } from '@/i18n/getTranslation';
import { getAlternates } from '@/lib/alternates';
import { siteBaseUrl } from '@/lib/constants';
import { getData } from '@/lib/content';
import { getLocalizedPath } from '@/lib/util';
import type { CalculatorData } from '../../../../types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const pageTitle = `${t('calculator')} - Arturo Campos`;
  const description = t('calculator-description');
  const alternates = getAlternates(locale, '/projects/tax-calculator-crc');
  return {
    title: t('calculator'),
    description,
    alternates,
    openGraph: {
      title: pageTitle,
      description,
      url: alternates.canonical,
      locale,
      images: [
        { url: `${siteBaseUrl}/images/calculator-og.png`, alt: pageTitle },
      ],
    },
  };
}

export default async function TaxCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { t } = getTranslation(locale);
  const calculatorConfig: CalculatorData = JSON.parse(
    getData('calculator-config.json')
  );
  const { config, salaryCurrencies, tracts } = calculatorConfig;

  const homePath = getLocalizedPath(locale, '/');
  const projectsPath = getLocalizedPath(locale, '/projects');

  return (
    <>
      <Breadcrumbs
        label={t('breadcrumbs')}
        links={[
          { href: homePath, label: t('home') },
          { href: projectsPath, label: t('projects') },
        ]}
      />
      <section>
        <Heading>{t('calculator')}</Heading>
        <div className='mt-3 text-sm text-gray-600'>
          <PostViews
            path={getLocalizedPath(locale, '/projects/tax-calculator-crc')}
          />
        </div>
        <p className='my-3'>{t('calculator-description')}.</p>
        <Calculator
          config={config}
          salaryCurrencies={salaryCurrencies}
          tracts={tracts}
        />
        <AdUnit slot={process.env.NEXT_PUBLIC_ADSENSE_CALCULATOR_SLOT!} />
        <Disclaimer config={config} locale={locale} />
        <DonateButton locale={locale} />
      </section>
    </>
  );
}
