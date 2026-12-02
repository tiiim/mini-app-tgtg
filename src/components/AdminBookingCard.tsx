import { Booking } from '../data/bookings';
import { formatBookingDate, formatBookingTime } from '../data/bookings';
import './AdminBookingCard.css';

interface AdminBookingCardProps {
  booking: Booking;
  onClick: () => void;
}

export function AdminBookingCard({ booking, onClick }: AdminBookingCardProps) {
  const formattedDate = formatBookingDate(booking);
  const timeWithFormat = formatBookingTime(booking);

  return (
    <button
      type="button"
      className="admin-booking-card"
      onClick={onClick}
      aria-label={`Запись: ${booking.firstName} ${booking.lastName}, ${formattedDate}, ${timeWithFormat}`}
    >
      <div className="card-icon-wrapper">
        <svg className="card-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </div>
      <div className="card-info">
        <span className="card-name">{booking.firstName} {booking.lastName}</span>
        <span className="card-date">{formattedDate}</span>
        <span className="card-time">{timeWithFormat}</span>
      </div>
    </button>
  );
}