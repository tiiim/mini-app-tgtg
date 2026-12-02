import { CalendarDayData } from '../utils/calendarUtils';
import './AdminCalendarDay.css';

interface AdminCalendarDayProps {
  day: CalendarDayData;
  isSelected: boolean;
  isPast: boolean;
  onToggle: (date: Date) => void;
}

export default function AdminCalendarDay({
  day,
  isSelected,
  isPast,
  onToggle,
}: AdminCalendarDayProps) {
  // Не рендерим неактивные дни (дни других месяцев)
  if (!day.isCurrentMonth) {
    return <div className="admin-calendar-day empty" aria-hidden="true" />;
  }

  const isClickable = !isPast;

  // Состояния:
  // - selected: малиновая кнопка
  // - past: светло-серая, не кликабельна
  // - future not selected: прозрачная, светло-серая цифра, кликабельна

  const classNames = [
    'admin-calendar-day',
    isSelected ? 'selected' : '',
    isPast ? 'past' : '',
    !isSelected && !isPast ? 'unselected' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      className={classNames}
      onClick={isClickable ? () => onToggle(day.date) : undefined}
      disabled={!isClickable}
      aria-label={isSelected
        ? `Снять выбор с ${day.day} ${day.date.toLocaleString('ru-RU', { month: 'long' })}`
        : isClickable
          ? `Выбрать ${day.day} ${day.date.toLocaleString('ru-RU', { month: 'long' })}`
          : undefined}
      aria-pressed={isSelected}
      aria-disabled={!isClickable}
    >
      <span className="admin-day-number">{day.day}</span>
    </button>
  );
}