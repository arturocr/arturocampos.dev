'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import { useParams } from 'next/navigation';

import ActiveLink from '@/components/active-link';
import useTranslation from '@/i18n/useTranslation';
import { getLocalizedPath } from '@/lib/util';

const linkClassName =
  'px-1 font-semibold tracking-tighter uppercase transition-colors border-l-4 lg:border-l-0 lg:border-b-4 lg:pt-1';
const inactiveClassName =
  'text-current border-transparent hover:border-secondary';

const NavLinks = () => {
  const { t } = useTranslation();
  const params = useParams();
  const locale = (params?.locale as string) || 'en';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const links = [
    { href: getLocalizedPath(locale, '/blog'), label: t('blog') },
    { href: getLocalizedPath(locale, '/projects'), label: t('projects') },
    { href: getLocalizedPath(locale, '/uses'), label: `/${t('uses')}` },
  ];

  return (
    <div
      onKeyDown={e => {
        if (e.key === 'Escape' && isMenuOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      <button
        aria-controls='site-menu'
        aria-expanded={isMenuOpen}
        aria-label={t('menu')}
        className='block p-1 -mr-1 rounded-md cursor-pointer lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        ref={menuButtonRef}
        title={t('menu')}
        type='button'
      >
        <svg
          aria-hidden='true'
          className={clsx('w-10 h-10', isMenuOpen && 'opened')}
          fill='currentColor'
          id='menu-icon'
          viewBox='0 0 100 100'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path d='M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058' />
          <path d='M 20,50 H 80' />
          <path d='M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942' />
        </svg>
      </button>
      <nav
        className={clsx(
          'absolute top-0 flex flex-col px-5 ml-12 space-y-4 overflow-hidden whitespace-nowrap transition-all bg-white rounded-md shadow-md lg:visible lg:opacity-100 lg:overflow-visible lg:bg-transparent lg:h-auto lg:flex-row lg:space-y-0 lg:ml-0 lg:space-x-2 lg:p-0 lg:rounded-none lg:relative lg:shadow-none',
          isMenuOpen
            ? 'h-auto py-4 border border-gray-200 opacity-100 lg:border-none'
            : // `invisible` also keeps the closed links out of the tab order
              'h-0 border-transparent opacity-0 invisible'
        )}
        id='site-menu'
      >
        {links.map(({ href, label }) => (
          <ActiveLink
            activeClassName='border-middle text-link'
            className={linkClassName}
            href={href}
            inactiveClassName={inactiveClassName}
            key={href}
            onClick={closeMenu}
          >
            {label}
          </ActiveLink>
        ))}
        <a
          className={clsx(linkClassName, inactiveClassName)}
          href='https://arturocampos.dev/ResumeArturoCampos.pdf'
          onClick={closeMenu}
          rel='noopener noreferrer'
          target='_blank'
        >
          {t('resume')}
        </a>
      </nav>
    </div>
  );
};

export default NavLinks;
