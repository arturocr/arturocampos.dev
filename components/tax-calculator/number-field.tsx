import { useRef, useState, type ReactNode } from 'react';
import clsx from 'clsx';

interface NumberFieldProps {
  addon?: ReactNode;
  className?: string;
  error: string;
  hint?: ReactNode;
  id: string;
  isValid?: (value: string) => boolean;
  label: string;
  onChange: (value: string) => void;
  placeholder?: string;
  step?: string;
  symbol?: string;
  value: string;
}

const NumberField = ({
  addon,
  className,
  error,
  hint,
  id,
  isValid = () => true,
  label,
  onChange,
  placeholder = '0.00',
  step = 'any',
  symbol,
  value,
}: NumberFieldProps) => {
  const edited = useRef(false);
  const [hasError, setHasError] = useState(false);
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const check = (input: HTMLInputElement): boolean =>
    input.validity.valid && isValid(input.value);

  return (
    <div className={clsx('flex-1', className)}>
      <label className='block text-sm font-medium text-gray-700' htmlFor={id}>
        {label}
      </label>
      <div className='relative mt-1 font-mono rounded-md shadow-sm'>
        {symbol && (
          <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
            <span className='text-gray-500'>{symbol}</span>
          </div>
        )}
        <input
          aria-describedby={
            clsx(hint && hintId, hasError && errorId) || undefined
          }
          aria-invalid={hasError}
          className={clsx(
            'block w-full rounded-md',
            symbol && 'pl-7',
            addon ? 'pr-16' : 'pr-3',
            hasError
              ? 'border-red-600 focus:ring-red-600 focus:border-red-600'
              : 'border-gray-300 focus:ring-secondary focus:border-secondary'
          )}
          id={id}
          min={0}
          name={id}
          // Wait until the user leaves the field to show an error, but clear it
          // as soon as the value is fixed.
          onBlur={e => setHasError(edited.current && !check(e.target))}
          onChange={e => {
            edited.current = true;
            if (hasError && check(e.target)) setHasError(false);
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          step={step}
          type='number'
          value={value}
        />
        {addon}
      </div>
      {hint && (
        <p className='my-1 text-sm text-gray-600' id={hintId}>
          {hint}
        </p>
      )}
      {/* Always rendered so screen readers announce the error when it appears */}
      <div aria-live='polite' className='text-sm text-red-700' id={errorId}>
        {hasError && <p className='my-1'>{error}</p>}
      </div>
    </div>
  );
};

export default NumberField;
