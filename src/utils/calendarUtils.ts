// Утилиты для работы с календарём

import { isDateAvailable, BOOKING_START_DATE } from '../data/availability';

export interface CalendarDayData {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isAvailable: boolean;
  isSelected: boolean;
  isPast: boolean;
  isToday: boolean;
}

export interface MonthCalendarData {
  year: number;
  month: number; // 0-11
  monthName: string;
  days: CalendarDayData[];
  availableCount: number;
}

/**
 * Получает название месяца на русском языке
 */
export function getMonthName(month: number): string {
  const months = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];
  return months[month];
}

/**
 * Получает короткое название дня недели (ПН, ВТ, СР, ЧТ, ПТ, СБ, ВС)
 */
export function getShortDayName(day: number): string {
  const days = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
  return days[day];
}

/**
 * Проверяет, является ли дата сегодня
 */
export function isToday(date: Date): boolean {
  const today = new Date();
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear();
}

/**
 * Проверяет, является ли дата прошедшей (до сегодняшнего дня)
 */
export function isPastDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < today;
}

/**
 * Генерирует данные календаря для конкретного месяца
 */
export function generateMonthCalendar(
  year: number,
  month: number,
  selectedDate: Date | null
): MonthCalendarData {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();

  // День недели первого дня месяца (0 = воскресенье, 1 = понедельник, ...)
  // Нам нужно, чтобы неделя начиналась с понедельника (1), поэтому:
  // 0 (воскресенье) -> 6, 1 (понедельник) -> 0, ..., 6 (суббота) -> 5
  let firstDayWeekday = firstDayOfMonth.getDay();
  firstDayWeekday = firstDayWeekday === 0 ? 6 : firstDayWeekday - 1;

  const days: CalendarDayData[] = [];
  const bookingStart = BOOKING_START_DATE ? new Date(BOOKING_START_DATE) : new Date();
  bookingStart.setHours(0, 0, 0, 0);

  // Пустые ячейки до первого дня месяца
  for (let i = 0; i < firstDayWeekday; i++) {
    const prevMonthDate = new Date(year, month, i - firstDayWeekday + 1);
    days.push({
      date: prevMonthDate,
      day: prevMonthDate.getDate(),
      isCurrentMonth: false,
      isAvailable: false,
      isSelected: false,
      isPast: true,
      isToday: false
    });
  }

  // Дни текущего месяца
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const past = isPastDate(date);
    const available = isDateAvailable(date) && !past && date >= bookingStart;
    const today = isToday(date);
    const selected = selectedDate !== null &&
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear();

    days.push({
      date,
      day,
      isCurrentMonth: true,
      isAvailable: available,
      isSelected: selected,
      isPast: past,
      isToday: today
    });
  }

  // Дополняем до полных недель (максимум 42 ячейки = 6 недель)
  while (days.length < 42) {
    const nextMonthDay = days.length - firstDayWeekday - daysInMonth + 1;
    const nextMonthDate = new Date(year, month + 1, nextMonthDay);
    days.push({
      date: nextMonthDate,
      day: nextMonthDate.getDate(),
      isCurrentMonth: false,
      isAvailable: false,
      isSelected: false,
      isPast: true,
      isToday: false
    });
  }

  // Считаем доступные дни в этом месяце
  const availableCount = days.filter(d => d.isCurrentMonth && d.isAvailable).length;

  return {
    year,
    month,
    monthName: getMonthName(month),
    days,
    availableCount
  };
}

/**
 * Генерирует массив месяцев для отображения (6 месяцев вперед)
 */
export function generateMonthsArray(startDate: Date, selectedDate: Date | null): MonthCalendarData[] {
  const months: MonthCalendarData[] = [];
  const start = new Date(startDate);
  start.setDate(1); // Начинаем с первого числа месяца

  for (let i = 0; i < 6; i++) {
    const month = start.getMonth();
    const year = start.getFullYear();
    months.push(generateMonthCalendar(year, month, selectedDate));
    start.setMonth(start.getMonth() + 1);
  }

  return months;
}