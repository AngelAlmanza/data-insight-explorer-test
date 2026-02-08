// Currency default is MXN
export const formatCurrency = (value: number, currency: string = 'MXN') => {
  return new Intl.NumberFormat(navigator.language, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};