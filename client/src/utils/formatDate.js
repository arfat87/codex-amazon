import { format, addDays, parseISO } from 'date-fns';

export const formatDate = (date, pattern = 'dd MMM yyyy') => {
  const value = typeof date === 'string' ? parseISO(date) : date;
  return format(value, pattern);
};

export const deliveryDate = (days = 1) => format(addDays(new Date(), days), 'EEEE, dd MMM');
