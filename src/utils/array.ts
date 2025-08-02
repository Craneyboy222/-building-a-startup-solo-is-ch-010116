export const uniqueArray = (arr: any[]): any[] => {
  try {
    return Array.from(new Set(arr));
  } catch (error) {
    console.error('Error creating unique array:', error);
    return arr;
  }
};

export const flattenArray = (arr: any[]): any[] => {
  try {
    return arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
  } catch (error) {
    console.error('Error flattening array:', error);
    return arr;
  }
};
