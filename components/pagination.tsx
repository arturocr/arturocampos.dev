import clsx from 'clsx';
import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  label: string;
  numPages: number;
  path: string;
}

const Pagination = ({
  currentPage,
  label,
  numPages,
  path,
}: PaginationProps) => {
  if (numPages <= 1) return null;

  return (
    <nav
      aria-label={label}
      className='flex flex-wrap justify-center gap-2 pt-8 border-t border-gray-200'
    >
      {Array.from({ length: numPages }, (_, i) => i + 1).map(page => (
        <Link
          aria-current={page === currentPage ? 'page' : undefined}
          className={clsx(
            'flex items-center justify-center rounded-lg min-w-11 h-11 px-3 font-medium tabular-nums transition-colors',
            page === currentPage
              ? 'text-white bg-primary hover:text-white'
              : 'text-primary hover:text-primary hover:bg-secondary/10'
          )}
          href={page === 1 ? path : `${path}?page=${page}`}
          key={page}
        >
          {page}
        </Link>
      ))}
    </nav>
  );
};

export default Pagination;
