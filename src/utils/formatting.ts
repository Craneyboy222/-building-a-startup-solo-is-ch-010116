export const formatPhoneNumber = (phoneNumber: string): string => {
  try {
    // Example: Simplistic formatting, adjust as needed
    const formatted = phoneNumber.replace(/\D/g, '');
    return formatted.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  } catch (error) {
    console.error('Error formatting phone number:', error);
    return phoneNumber;
  }
};

export const formatDate = (date: Date): string => {
  try {
    return date.toISOString().split('T')[0];
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};
