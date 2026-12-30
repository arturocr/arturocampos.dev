import { Fragment } from 'react';
import Link from 'next/link';

interface BreadcrumbsProps {
  label: string;
  links: { href: string; label: string }[];
}

const Breadcrumbs = ({ label, links }: BreadcrumbsProps) => (
  <nav aria-label={label} className='flex gap-2 mb-3 text-sm text-gray-600'>
    {links.map((link, index) => (
      <Fragment key={link.href}>
        {index > 0 && <span aria-hidden='true'>/</span>}
        <Link
          className='text-gray-600 underline-offset-3 hover:text-link hover:underline'
          href={link.href}
        >
          {link.label}
        </Link>
      </Fragment>
    ))}
  </nav>
);

export default Breadcrumbs;
