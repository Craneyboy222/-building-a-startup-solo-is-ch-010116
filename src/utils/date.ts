import moment from 'moment';

export const addDays = (date: Date, days: number): Date => {
  try {
    return moment(date).add(days, 'days').toDate();
  } catch (error) {
    console.error('Error adding days to date:', error);
    return date;
  }
};

export const isWeekend = (date: Date): boolean => {
  try {
    const day = moment(date).day();
    return day === 0 || day === 6;
  } catch (error) {
    console.error('Error checking if date is a weekend:', error);
    return false;
  }
};
