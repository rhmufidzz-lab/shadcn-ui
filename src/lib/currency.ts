import { currencyRates } from './data';

export type Currency = 'USD' | 'IDR' | 'EGP';

export const formatCurrency = (amount: number, currency: Currency): string => {
  const convertedAmount = amount * currencyRates[currency];
  
  switch (currency) {
    case 'USD':
      return `$${convertedAmount.toFixed(2)}`;
    case 'IDR':
      return `Rp ${convertedAmount.toLocaleString('id-ID')}`;
    case 'EGP':
      return `ج.م ${convertedAmount.toFixed(2)}`;
    default:
      return `$${amount.toFixed(2)}`;
  }
};

export const convertPrice = (priceUSD: number, currency: Currency): number => {
  return priceUSD * currencyRates[currency];
};