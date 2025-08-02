/* Phone utilities */

export function formatPhoneNumber(phoneNumber: string): string {
  const cleaned = ('' + phoneNumber).replace(/\\D/g, '');
  const match = cleaned.match(/^(\\d{1,3})(\\d{3})(\\d{4})$/);
  if (match) {
    return `+${match[1]} (${match[2]}) ${match[3]}`;
  }
  return phoneNumber;
}

export function isValidPhoneNumber(phoneNumber: string): boolean {
  return /^\\+?[1-9]\\d{1,14}$/.test(phoneNumber);
}