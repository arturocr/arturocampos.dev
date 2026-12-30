import useSWR from 'swr';

import fetcher from '@/lib/fetcher';
import { parseAmount } from '@/lib/tax-calculator';

/** Today's official USD to CRC rate. Nothing is requested while disabled. */
const useExchangeRate = (enabled = true) => {
  const { data, error } = useSWR<{ compra: number }>(
    enabled ? 'https://tipodecambio.paginasweb.cr/api' : null,
    fetcher,
    { revalidateOnFocus: false }
  );
  const rate = parseAmount(data?.compra);

  return { isUnavailable: rate === 0 && Boolean(data || error), rate };
};

export default useExchangeRate;
