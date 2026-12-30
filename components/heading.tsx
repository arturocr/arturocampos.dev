import Link from 'next/link';
import clsx from 'clsx';
import type { ReactNode } from 'react';

interface HeadingProps {
  className?: string;
  children: ReactNode;
  linkTo?: string;
}

const Heading = ({ className, children, linkTo }: HeadingProps) => (
  <h1
    className={clsx(
      'pb-1 text-4xl font-bold leading-none tracking-tight text-primary md:font-extrabold md:text-5xl',
      className
    )}
  >
    {linkTo ? (
      <Link href={linkTo} className='text-primary hover:text-link'>
        {children}
      </Link>
    ) : (
      children
    )}
  </h1>
);

export default Heading;
