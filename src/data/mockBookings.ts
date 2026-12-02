// Демонстрационные данные для локальной разработки админки
// ВНИМАНИЕ: Это тестовые данные. В продакшене данные приходят с сервера.
// Не используйте реальные персональные данные в этом файле.

import { Booking } from './bookings';
import { formatISO } from '../utils/dateUtils';
import { isActiveBooking, isPending, sortBookingsByDateTime, sortPendingByCreatedAt } from './bookings';

// Вспомогательная функция для создания дат в будущем
function getFutureDate(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
}

// Генерация актуальных будущих дат для демонстрации
const date1 = getFutureDate(1);   // завтра
const date2 = getFutureDate(2);   // послезавтра
const date3 = getFutureDate(3);   // через 3 дня

export const mockBookings: Booking[] = [
  // Подтверждённые записи (confirmed) - актуальные, будущие
  {
    id: 'booking-001',
    telegramUserId: '111111111',
    firstName: 'Иван',
    lastName: 'Иванов',
    date: date1,
    startTime: '13:00',
    endTime: '13:55',
    format: 'offline',
    status: 'confirmed',
    createdAt: formatISO(new Date(Date.now() - 86400000 * 2)), // 2 дня назад
    confirmedAt: formatISO(new Date(Date.now() - 86400000 * 1)),
  },
  {
    id: 'booking-002',
    telegramUserId: '111111111',
    firstName: 'Иван',
    lastName: 'Иванов',
    date: date2,
    startTime: '18:00',
    endTime: '18:55',
    format: 'online',
    status: 'confirmed',
    createdAt: formatISO(new Date(Date.now() - 86400000 * 3)),
    confirmedAt: formatISO(new Date(Date.now() - 86400000 * 2)),
  },
  {
    id: 'booking-003',
    telegramUserId: '111111111',
    firstName: 'Иван',
    lastName: 'Иванов',
    date: date2,
    startTime: '15:00',
    endTime: '15:55',
    format: 'online',
    status: 'confirmed',
    createdAt: formatISO(new Date(Date.now() - 86400000 * 1)),
    confirmedAt: formatISO(new Date()),
  },
  // Ожидающие заявки (pending)
  {
    id: 'request-001',
    telegramUserId: '222222222',
    firstName: 'Иван',
    lastName: 'Иванов',
    date: date3,
    startTime: '15:00',
    endTime: '15:55',
    format: 'offline',
    status: 'pending',
    createdAt: formatISO(new Date(Date.now() - 3600000)), // 1 час назад
    confirmedAt: null,
  },
  {
    id: 'request-002',
    telegramUserId: '222222222',
    firstName: 'Иван',
    lastName: 'Иванов',
    date: date3,
    startTime: '16:00',
    endTime: '16:55',
    format: 'online',
    status: 'pending',
    createdAt: formatISO(new Date(Date.now() - 1800000)), // 30 мин назад
    confirmedAt: null,
  },
  // Прошедшая запись (не должна показываться в списке актуальных)
  {
    id: 'booking-004',
    telegramUserId: '333333333',
    firstName: 'Анна',
    lastName: 'Петрова',
    date: '2025-01-01',
    startTime: '10:00',
    endTime: '10:55',
    format: 'offline',
    status: 'confirmed',
    createdAt: formatISO(new Date('2024-12-25T10:00:00Z')),
    confirmedAt: formatISO(new Date('2024-12-26T10:00:00Z')),
  },
  // Отклонённая заявка
  {
    id: 'request-003',
    telegramUserId: '444444444',
    firstName: 'Сергей',
    lastName: 'Сидоров',
    date: date1,
    startTime: '11:00',
    endTime: '11:55',
    format: 'online',
    status: 'rejected',
    createdAt: formatISO(new Date(Date.now() - 86400000 * 5)),
    confirmedAt: null,
  },
];

// Функции для получения отфильтрованных списков
export function getConfirmedBookings(): Booking[] {
  return sortBookingsByDateTime(mockBookings.filter(b => isActiveBooking(b)));
}

export function getPendingBookings(): Booking[] {
  return sortPendingByCreatedAt(mockBookings.filter(b => isPending(b)));
}