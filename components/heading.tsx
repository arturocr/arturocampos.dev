import clsx from 'clsx';
import type { ReactNode } from 'react';

interface HeadingProps {
  className?: string;
  children: ReactNode;
}

const Heading = ({ className, children }: HeadingProps) => (
  <h1
    className={clsx(
      'pb-1 text-4xl font-bold leading-none tracking-tight text-balance text-primary md:font-extrabold md:text-5xl',
      className
    )}
  >
    {children}
  </h1>
);

export default Heading;
