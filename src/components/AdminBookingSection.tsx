import { Booking } from '../data/bookings';
import { AdminBookingCard } from './AdminBookingCard';
import './AdminBookingSection.css';

interface AdminBookingSectionProps {
  title: string;
  bookings: Booking[];
  emptyMessage: string;
  onBookingClick: (booking: Booking) => void;
  isLoading?: boolean;
}

export function AdminBookingSection({
  title,
  bookings,
  emptyMessage,
  onBookingClick,
  isLoading = false,
}: AdminBookingSectionProps) {
  return (
    <section className="admin-booking-section">
      <h2 className="section-title">{title}</h2>
      <div className="section-list" role="list">
        {isLoading ? (
          // Скелетоны загрузки
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="booking-card-skeleton" aria-hidden="true">
              <div className="skeleton-icon" />
              <div className="skeleton-lines">
                <div className="skeleton-line short" />
                <div className="skeleton-line medium" />
                <div className="skeleton-line medium" />
              </div>
            </div>
          ))
        ) : bookings.length > 0 ? (
          bookings.map(booking => (
            <AdminBookingCard
              key={booking.id}
              booking={booking}
              onClick={() => onBookingClick(booking)}
            />
          ))
        ) : (
          <div className="empty-state" role="status">
            {emptyMessage}
          </div>
        )}
      </div>
    </section>
  );
}