// Единая модель данных для записей (пользовательская и административная части)

export type BookingFormat = 'offline' | 'online';
export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  telegramUserId: string;
  firstName: string;
  lastName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  format: BookingFormat;
  status: BookingStatus;
  createdAt: string; // ISO 8601
  confirmedAt: string | null;
}

// Функции для работы со статусами
export function isPending(booking: Booking): boolean {
  return booking.status === 'pending';
}

export function isConfirmed(booking: Booking): boolean {
  return booking.status === 'confirmed';
}

export function isActiveBooking(booking: Booking): boolean {
  return booking.status === 'confirmed' && !isPastBooking(booking);
}

// Проверка, что запись не в прошлом
export function isPastBooking(booking: Booking): boolean {
  const now = new Date();
  const bookingDateTime = new Date(`${booking.date}T${booking.startTime}`);
  return bookingDateTime < now;
}

// Форматирование для отображения
export function formatBookingDate(booking: Booking): string {
  const date = new Date(`${booking.date}T00:00:00`);
  const day = date.getDate();
  const month = date.toLocaleString('ru-RU', { month: 'long' });
  const weekday = date.toLocaleString('ru-RU', { weekday: 'long' });
  const weekdayLower = weekday.charAt(0).toLowerCase() + weekday.slice(1);
  return `${day} ${month}, ${weekdayLower}`;
}

export function formatBookingTime(booking: Booking): string {
  return `${booking.startTime}-${booking.endTime} ${booking.format === 'offline' ? 'Очно' : 'Онлайн'}`;
}

export function formatBookingTimeShort(booking: Booking): string {
  return `${booking.startTime}-${booking.endTime}`;
}

export function getFormatLabel(format: BookingFormat): string {
  return format === 'offline' ? 'Очно' : 'Онлайн';
}

// Сортировка: ближайшие даты/время первыми
export function sortBookingsByDateTime(bookings: Booking[]): Booking[] {
  return [...bookings].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.startTime}`);
    const dateB = new Date(`${b.date}T${b.startTime}`);
    return dateA.getTime() - dateB.getTime();
  });
}

// Сортировка заявок: старые первыми (по createdAt)
export function sortPendingByCreatedAt(bookings: Booking[]): Booking[] {
  return [...bookings].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateA - dateB;
  });
}