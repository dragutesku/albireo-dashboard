  let months: any = {
    0: 'January',
    1: 'February',
    2: 'March',
    3: 'April',
    4: 'May',
    5: 'June',
    6: 'July',
    7: 'August',
    8: 'September',
    9: 'October',
    10: 'November',
    11: 'December'
  };


  let days: readonly string[] = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
  ];

  // Get current date
  let date = new Date();
  export const currentYear: number = Number(date.getFullYear()) ?? 0;
  export const currentMonth: number = Number(date.getMonth() + 1) ?? 0; // months are zero based
  export const dayInMonth: number = Number(date.getDate()) ?? 0;

  // Currently selected year and month
  // monthInView: number = this.currentMonth;
  // yearInView: number = this.currentYear;

  // Calculate days, generate array & get weekday
  export const daysInCurrentMonth: number = Number(new Date(currentYear, currentMonth, 0).getDate()) ?? 0;
  export const daysInMonth: number[] = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);
  export const isWeekDay = !!days.filter(day => day.localeCompare(days[5]) && day.localeCompare(days[6]));
