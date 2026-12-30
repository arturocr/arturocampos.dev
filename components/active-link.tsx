'use client';

import type { ComponentPropsWithoutRef } from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface ActiveLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  activeClassName: string;
  href: string;
  inactiveClassName: string;
}

const ActiveLink = ({
  activeClassName,
  className,
  href,
  inactiveClassName,
  ...props
}: ActiveLinkProps) => {
  // Prerendered English pages see the internal `/en/...` path, while the browser
  // sees it without the prefix. Both have to match or the active style is lost.
  const pathname = usePathname().replace(/^\/en(?=\/|$)/, '') || '/';
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      {...props}
      aria-current={
        isActive ? (pathname === href ? 'page' : 'true') : undefined
      }
      className={clsx(
        className,
        isActive ? activeClassName : inactiveClassName
      )}
      href={href}
      scroll
    />
  );
};

export default ActiveLink;
