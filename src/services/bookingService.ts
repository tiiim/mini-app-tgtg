// Сервис для работы с заявками на запись
// В будущем будет вызывать API endpoints
// Сейчас использует моковые данные для демонстрации

import { Booking } from '../data/bookings';
import { getConfirmedBookings, getPendingBookings, mockBookings } from '../data/mockBookings';
import { isPending } from '../data/bookings';

export interface BookingService {
  getConfirmedBookings: () => Promise<Booking[]>;
  getPendingBookings: () => Promise<Booking[]>;
  getBookingById: (id: string) => Promise<Booking | null>;
  confirmBooking: (id: string) => Promise<Booking>;
  rejectBooking: (id: string) => Promise<Booking>;
  cancelBooking: (id: string) => Promise<Booking>;
}

// Локальная реализация для разработки (использует mock данные)
export const localBookingService: BookingService = {
  async getConfirmedBookings() {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 300));
    return getConfirmedBookings();
  },

  async getPendingBookings() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getPendingBookings();
  },

  async getBookingById(id: string) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockBookings.find(b => b.id === id) || null;
  },

  async confirmBooking(id: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const booking = mockBookings.find(b => b.id === id);
    if (!booking) throw new Error('Запись не найдена');
    if (!isPending(booking)) throw new Error('Можно подтвердить только ожидающие заявки');

    // В реальности это будет PATCH /api/bookings/:id/confirm
    return {
      ...booking,
      status: 'confirmed' as const,
      confirmedAt: new Date().toISOString(),
    };
  },

  async rejectBooking(id: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const booking = mockBookings.find(b => b.id === id);
    if (!booking) throw new Error('Запись не найдена');
    if (!isPending(booking)) throw new Error('Можно отклонить только ожидающие заявки');

    return {
      ...booking,
      status: 'rejected' as const,
    };
  },

  async cancelBooking(id: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const booking = mockBookings.find(b => b.id === id);
    if (!booking) throw new Error('Запись не найдена');

    return {
      ...booking,
      status: 'cancelled' as const,
    };
  },
};

// Фабрика для получения сервиса (в будущем будет переключаться на API)
// export function createBookingService(initData: string): BookingService {
//   return {
//     async getConfirmedBookings() {
//       const res = await fetch('/api/admin/bookings?status=confirmed', {
//         headers: { 'Authorization': `Telegram ${initData}` }
//       });
//       return res.json();
//     },
//     // ... остальные методы
//   };
// }

// Экспорт текущего сервиса (для разработки — localBookingService)
export const bookingService = localBookingService;