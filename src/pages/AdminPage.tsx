import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminBookingSection } from '../components/AdminBookingSection';
import { bookingService } from '../services/bookingService';
import { Booking } from '../data/bookings';
import './AdminPage.css';

export default function AdminPage() {
  const navigate = useNavigate();
  const [confirmedBookings, setConfirmedBookings] = useState<Booking[]>([]);
  const [pendingBookings, setPendingBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [confirmed, pending] = await Promise.all([
        bookingService.getConfirmedBookings(),
        bookingService.getPendingBookings(),
      ]);
      setConfirmedBookings(confirmed);
      setPendingBookings(pending);
    } catch (err) {
      console.error('[AdminPage] Ошибка загрузки записей:', err);
      setError('Не удалось загрузить записи. Попробуйте ещё раз.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleConfirmedClick = (booking: Booking) => {
    navigate(`/admin/bookings/${booking.id}`);
  };

  const handlePendingClick = (booking: Booking) => {
    navigate(`/admin/requests/${booking.id}`);
  };

  const handleRetry = () => {
    loadBookings();
  };

  const handleCalendarClick = () => {
    navigate('/admin/calendar');
  };

  return (
    <div className="page-container admin-page">
      {/* Верхняя розовая плашка */}
      <div className="top-panel">
        <span>Время за вами!</span>
      </div>

      {/* Заголовок и списки */}
      <div className="admin-content">
        {/* Раздел подтверждённых записей */}
        <AdminBookingSection
          title="Подтверждённые записи"
          bookings={confirmedBookings}
          emptyMessage="Подтверждённых записей пока нет"
          onBookingClick={handleConfirmedClick}
          isLoading={isLoading}
        />

        {/* Раздел ожидающих заявок */}
        <AdminBookingSection
          title="Ожидают вашего ответа"
          bookings={pendingBookings}
          emptyMessage="Нет заявок, ожидающих ответа"
          onBookingClick={handlePendingClick}
          isLoading={isLoading}
        />
      </div>

      {/* Ошибка загрузки */}
      {error && !isLoading && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" className="retry-button" onClick={handleRetry}>
            Повторить
          </button>
        </div>
      )}

      {/* Нижний блок с кнопкой календаря */}
      <div className="admin-footer">
        <button
          type="button"
          className="calendar-button"
          onClick={handleCalendarClick}
          disabled={isLoading}
        >
          <svg className="calendar-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>Перейти к календарю</span>
        </button>

        <div className="bottom-signature">
          ВАШЕ ВРЕМЯ — ВАШ ВЫБОР
        </div>
      </div>

      {/* Нижний отступ для безопасной прокрутки */}
      <div className="bottom-spacer" />
    </div>
  );
}