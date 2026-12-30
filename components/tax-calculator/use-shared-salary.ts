import { useState } from 'react';

// Keeps the salary while moving between the home page and the calculator. It
// only lives in memory: it's never stored, added to the URL or sent anywhere,
// and it's gone when the page is reloaded.
const shared: { currency: string | null; input: string | null } = {
  currency: null,
  input: null,
};

const useSharedSalary = (defaultCurrency: string) => {
  const [currency, setCurrency] = useState(shared.currency ?? defaultCurrency);
  // `null` until the user types an amount
  const [input, setInput] = useState(shared.input);

  return {
    currency,
    input,
    setCurrency: (value: string) => {
      shared.currency = value;
      setCurrency(value);
    },
    setInput: (value: string) => {
      // An empty field goes back to each page's default. The amount is only
      // right in the currency it was typed in, so they're kept together.
      shared.input = value || null;
      shared.currency = currency;
      setInput(value);
    },
  };
};

export default useSharedSalary;
