export const formatCurrency = (amount: number, currencySymbol: string = '$'): string => {
  try {
    return `${currencySymbol}${amount.toFixed(2)}`;
  } catch (error) {
    console.error('Error formatting currency:', error);
    return `${currencySymbol}0.00`;
  }
};

export const parseCurrency = (value: string): number => {
  try {
    return parseFloat(value.replace(/[^0-9.-]+/g, ''));
  } catch (error) {
    console.error('Error parsing currency:', error);
    return 0;
  }
};
