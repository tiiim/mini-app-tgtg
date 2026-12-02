import { CalendarDayData } from '../utils/calendarUtils';
import './CalendarDay.css';

interface CalendarDayProps {
  day: CalendarDayData;
  onSelect: (date: Date) => void;
}

export default function CalendarDay({ day, onSelect }: CalendarDayProps) {
  // Не рендерим неактивные дни (дни других месяцев)
  if (!day.isCurrentMonth) {
    return <div className="calendar-day empty" aria-hidden="true" />;
  }

  const isClickable = day.isAvailable && !day.isPast;

  return (
    <button
      type="button"
      className={`calendar-day ${day.isAvailable ? 'available' : 'unavailable'} ${day.isSelected ? 'selected' : ''} ${day.isToday ? 'today' : ''} ${day.isPast ? 'past' : ''}`}
      onClick={isClickable ? () => onSelect(day.date) : undefined}
      disabled={!isClickable}
      aria-label={day.isAvailable ? `Выбрать ${day.day} ${day.date.toLocaleString('ru-RU', { month: 'long' })}` : undefined}
      aria-pressed={day.isSelected}
      aria-disabled={!isClickable}
    >
      <span className="day-number">{day.day}</span>
    </button>
  );
}