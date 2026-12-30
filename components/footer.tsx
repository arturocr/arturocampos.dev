import { getTranslation } from '@/i18n/getTranslation';
import ContactLinks from '@/components/contact-links';

interface FooterProps {
  locale: string;
}

const Footer = ({ locale }: FooterProps) => {
  const { t } = getTranslation(locale);
  // Server component: rendered once per request/build, so this is safe.
  // oxlint-disable-next-line react/purity
  const year = new Date().getFullYear();
  return (
    <footer className='w-full pt-3 pb-2 text-sm font-light text-center text-gray-600 bg-gray-100 md:pb-6'>
      <p className='my-0'>
        &copy; {year} Arturo Campos | {t('made-with')}{' '}
        <span aria-label={t('love')} className='align-middle' role='img'>
          ♥️
        </span>{' '}
        {t('and')}{' '}
        <span aria-label={t('coffee')} className='align-middle' role='img'>
          ☕️
        </span>
      </p>
      <ContactLinks />
    </footer>
  );
};

export default Footer;
