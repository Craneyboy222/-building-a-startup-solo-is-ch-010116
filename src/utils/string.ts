export const truncateString = (str: string, num: number): string => {
  try {
    if (str.length <= num) return str;
    return str.slice(0, num) + '...';
  } catch (error) {
    console.error('Error truncating string:', error);
    return str;
  }
};

export const capitalize = (str: string): string => {
  try {
    return str.charAt(0).toUpperCase() + str.slice(1);
  } catch (error) {
    console.error('Error capitalizing string:', error);
    return str;
  }
};
