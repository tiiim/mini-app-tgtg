// Данные доступных дат для записи
// Формат: "YYYY-MM": ["YYYY-MM-DD", ...]
// В будущем эти данные будут приходить с сервера

export interface AvailabilityData {
  [monthKey: string]: string[];
}

// Демонстрационные данные для декабря 2026 (текущий месяц)
// ВНИМАНИЕ: Это тестовые демонстрационные данные, не реальные свободные даты
export const availability: AvailabilityData = {
  "2026-12": [
    "2026-12-08",
    "2026-12-10",
    "2026-12-15",
    "2026-12-17",
    "2026-12-22",
    "2026-12-24",
    "2026-12-29",
    "2026-12-31"
  ],
  "2027-01": [
    "2027-01-05",
    "2027-01-07",
    "2027-01-12",
    "2027-01-14",
    "2027-01-19",
    "2027-01-21",
    "2027-01-26",
    "2027-01-28"
  ],
  "2027-02": [
    "2027-02-02",
    "2027-02-04",
    "2027-02-09",
    "2027-02-11",
    "2027-02-16",
    "2027-02-18",
    "2027-02-23",
    "2027-02-25"
  ],
  "2027-03": [
    "2027-03-02",
    "2027-03-04",
    "2027-03-09",
    "2027-03-11",
    "2027-03-16",
    "2027-03-18",
    "2027-03-23",
    "2027-03-25"
  ],
  "2027-04": [
    "2027-04-06",
    "2027-04-08",
    "2027-04-13",
    "2027-04-15",
    "2027-04-20",
    "2027-04-22",
    "2027-04-27",
    "2027-04-29"
  ],
  "2027-05": [
    "2027-05-04",
    "2027-05-06",
    "2027-05-11",
    "2027-05-13",
    "2027-05-18",
    "2027-05-20",
    "2027-05-25",
    "2027-05-27"
  ]
};

// Настройка начала периода бронирования
// Если не задана, используется текущая дата
// Установлено на текущий месяц для демонстрации навигации
export const BOOKING_START_DATE = new Date('2026-12-01');

// Функция для получения доступных дат за месяц
export function getAvailableDatesForMonth(year: number, month: number): string[] {
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
  return availability[monthKey] || [];
}

// Функция для проверки, доступна ли дата
export function isDateAvailable(date: Date): boolean {
  const dateStr = formatDateKey(date);
  const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  const monthDates = availability[monthKey] || [];
  return monthDates.includes(dateStr);
}

// Вспомогательная функция для форматирования даты в ключ YYYY-MM-DD
export function formatDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// Функция для парсинга даты из строки YYYY-MM-DD
export function parseDateKey(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}