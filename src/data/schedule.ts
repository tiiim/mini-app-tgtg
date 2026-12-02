// Структуры данных для расписания администратора
// Единый источник истины для административной и пользовательской частей

export interface TimeSlot {
  id: string;
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
  status: 'available' | 'pending' | 'booked' | 'blocked';
}

export interface ScheduleDay {
  date: string;           // YYYY-MM-DD
  isOpen: boolean;        // День открыт для записи
  timeSlots: TimeSlot[];  // Временные интервалы
}

// Черновик выбранных дат (до настройки времени)
export interface ScheduleDraft {
  selectedDates: string[]; // YYYY-MM-DD
}

// Сохранённое расписание (опубликованное)
export interface SavedSchedule {
  days: ScheduleDay[];
  updatedAt: string; // ISO date
}

// Ключи для localStorage (только для демо-режима разработки)
export const STORAGE_KEYS = {
  DRAFT: 'admin_schedule_draft',
  SAVED: 'admin_schedule_saved',
} as const;

// Форматирование даты в YYYY-MM-DD
export function formatDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// Парсинг даты из YYYY-MM-DD
export function parseDateKey(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Проверка, является ли дата прошедшей
export function isPastDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < today;
}

// Склонение слова "день"
export function getDaySuffix(count: number): string {
  if (count % 10 === 1 && count % 100 !== 11) return 'день';
  if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) return 'дня';
  return 'дней';
}

// Сортировка дат в хронологическом порядке
export function sortDates(dates: string[]): string[] {
  return [...dates].sort((a, b) => a.localeCompare(b));
}

// Удаление дубликатов дат
export function uniqueDates(dates: string[]): string[] {
  return [...new Set(dates)];
}