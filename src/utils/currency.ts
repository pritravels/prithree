import { CurrencyCode } from '../types/travel';

const RATES: Record<CurrencyCode, number> = {
  USD: 1,
  LKR: 300,
  EUR: 0.92,
};

export function formatPrice(amountUsd: number, currency: CurrencyCode): string {
  const converted = Math.round(amountUsd * RATES[currency]);
  if (currency === 'USD') {
    return `$${converted.toLocaleString('en-US')}`;
  }
  if (currency === 'EUR') {
    return `€${converted.toLocaleString('en-US')}`;
  }
  return `LKR ${converted.toLocaleString('en-US')}`;
}
