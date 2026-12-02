// Сервис для работы с расписанием администратора
// В будущем будет вызывать API endpoints
// Сейчас использует localStorage для демонстрации

import { ScheduleDraft, SavedSchedule, STORAGE_KEYS } from '../data/schedule';

// Интерфейс сервиса расписания
export interface ScheduleService {
  // Черновик (выбранные даты до настройки времени)
  getDraft: () => Promise<ScheduleDraft>;
  saveDraft: (draft: ScheduleDraft) => Promise<void>;
  clearDraft: () => Promise<void>;

  // Сохранённое расписание (опубликованное)
  getSavedSchedule: () => Promise<SavedSchedule>;
  saveSchedule: (schedule: SavedSchedule) => Promise<void>;

  // Проверки
  hasExistingBookings: (date: string) => Promise<boolean>;
  isDateInSavedSchedule: (date: string) => Promise<boolean>;
}

// Проверка, доступен ли localStorage
function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

// Получение черновика
async function getDraftLocal(): Promise<ScheduleDraft> {
  if (!isStorageAvailable()) return { selectedDates: [] };
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DRAFT);
    return data ? JSON.parse(data) : { selectedDates: [] };
  } catch {
    return { selectedDates: [] };
  }
}

// Сохранение черновика
async function saveDraftLocal(draft: ScheduleDraft): Promise<void> {
  if (!isStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.DRAFT, JSON.stringify(draft));
  } catch {
    // Игнорируем ошибки localStorage
  }
}

// Очистка черновика
async function clearDraftLocal(): Promise<void> {
  if (!isStorageAvailable()) return;
  try {
    localStorage.removeItem(STORAGE_KEYS.DRAFT);
  } catch {
    // Игнорируем ошибки localStorage
  }
}

// Получение сохранённого расписания
async function getSavedScheduleLocal(): Promise<SavedSchedule> {
  if (!isStorageAvailable()) return { days: [], updatedAt: new Date().toISOString() };
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SAVED);
    return data ? JSON.parse(data) : { days: [], updatedAt: new Date().toISOString() };
  } catch {
    return { days: [], updatedAt: new Date().toISOString() };
  }
}

// Сохранение расписания
async function saveScheduleLocal(schedule: SavedSchedule): Promise<void> {
  if (!isStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(schedule));
  } catch {
    // Игнорируем ошибки localStorage
  }
}

// Проверка существующих записей (заглушка - в будущем API)
async function hasExistingBookingsLocal(_date: string): Promise<boolean> {
  // TODO: В продакшене проверить через API /api/bookings?date=...
  // Пока возвращаем false для демонстрации
  return false;
}

// Проверка, есть ли дата в сохранённом расписании
async function isDateInSavedScheduleLocal(date: string): Promise<boolean> {
  const schedule = await getSavedScheduleLocal();
  return schedule.days.some(d => d.date === date);
}

// Локальная реализация для разработки
export const localScheduleService: ScheduleService = {
  async getDraft() {
    await new Promise(resolve => setTimeout(resolve, 100));
    return getDraftLocal();
  },

  async saveDraft(draft) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return saveDraftLocal(draft);
  },

  async clearDraft() {
    await new Promise(resolve => setTimeout(resolve, 100));
    return clearDraftLocal();
  },

  async getSavedSchedule() {
    await new Promise(resolve => setTimeout(resolve, 100));
    return getSavedScheduleLocal();
  },

  async saveSchedule(schedule) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return saveScheduleLocal({
      ...schedule,
      updatedAt: new Date().toISOString(),
    });
  },

  async hasExistingBookings(date) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return hasExistingBookingsLocal(date);
  },

  async isDateInSavedSchedule(date) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return isDateInSavedScheduleLocal(date);
  },
};

// Фабрика для получения сервиса (в будущем будет переключаться на API)
export function createScheduleService(): ScheduleService {
  return localScheduleService;
}

// Экспорт текущего сервиса (для разработки — localScheduleService)
export const scheduleService = localScheduleService;