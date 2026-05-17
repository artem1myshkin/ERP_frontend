const parseDateString = (dateString: string): Date | null => {
  const match = dateString.trim().match(/^(\d{4})[.-](\d{2})[.-](\d{2})$/);

  if (!match) {
    return null;
  }

  const [, yearString, monthString, dayString] = match;
  const year = Number(yearString);
  const month = Number(monthString);
  const day = Number(dayString);
  const parsedDate = new Date(year, month - 1, day);

  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getDate() !== day
  ) {
    return null;
  }

  return parsedDate;
};

export const isDateMoreThanOneDayAhead = (dateString: string | null): boolean => {
  if (!dateString) {
    return false;
  }

  const inputDate = parseDateString(dateString);

  if (!inputDate) {
    return false;
  }

  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diffTime = todayStart.getTime() - inputDate.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  return diffDays > 1;
};
