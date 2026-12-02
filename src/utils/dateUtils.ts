// Утилиты для форматирования дат

const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

/**
 * Получает название месяца в родительном падеже (для "9 июня")
 */
export function getMonthGenitive(month: number): string {
  return MONTHS_GENITIVE[month];
}

/**
 * Форматирует дату в строку "9 июня, вторник"
 */
export function formatDateWithWeekday(date: Date): string {
  const day = date.getDate();
  const month = date.toLocaleString('ru-RU', { month: 'long' });
  const weekday = date.toLocaleString('ru-RU', { weekday: 'long' });
  // Первый символ дня недели в нижнем регистре
  const weekdayLower = weekday.charAt(0).toLowerCase() + weekday.slice(1);
  return `${day} ${month}, ${weekdayLower}`;
}

/**
 * Форматирует дату в короткую строку "9 июня"
 */
export function formatDateShort(date: Date): string {
  const day = date.getDate();
  const month = date.toLocaleString('ru-RU', { month: 'long' });
  return `${day} ${month}`;
}

/**
 * Получает название дня недели
 */
export function getWeekdayName(date: Date): string {
  return date.toLocaleString('ru-RU', { weekday: 'long' });
}

/**
 * Добавляет дни к дате
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Форматирует дату в ISO строку
 */
export function formatISO(date: Date): string {
  return date.toISOString();
}