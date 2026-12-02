import { MonthCalendarData } from '../utils/calendarUtils';
import AdminCalendarDay from './AdminCalendarDay';
import { getDaySuffix } from '../data/schedule';
import './AdminMonthCalendar.css';

interface AdminMonthCalendarProps {
  monthData: MonthCalendarData;
  selectedDates: string[]; // YYYY-MM-DD
  onDayToggle: (date: Date) => void;
  isPastDate: (date: Date) => boolean;
}

const WEEK_DAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

export default function AdminMonthCalendar({
  monthData,
  selectedDates,
  onDayToggle,
  isPastDate,
}: AdminMonthCalendarProps) {
  const { monthName, year, month, days } = monthData;

  // Считаем выбранные дни для этого месяца
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
  const selectedCount = selectedDates.filter(d => d.startsWith(monthKey)).length;

  return (
    <div className="admin-month-calendar" role="region" aria-label={`${monthName} ${year}`}>
      {/* Заголовок месяца с счётчиком */}
      <header className="admin-month-header">
        <h2 className="admin-month-title">{monthName} {year}</h2>
        <span className="admin-selected-badge">
          {selectedCount === 0 ? '0 дней' : `${selectedCount} ${getDaySuffix(selectedCount)}`}
        </span>
      </header>

      {/* Дни недели */}
      <div className="admin-week-days" role="row" aria-label="Дни недели">
        {WEEK_DAYS.map((day, index) => (
          <div key={index} className="admin-week-day" role="columnheader">
            {day}
          </div>
        ))}
      </div>

      {/* Сетка календаря */}
      <div className="admin-calendar-grid" role="grid" aria-label={`${monthName} ${year}`}>
        {days.map((day, index) => (
          <AdminCalendarDay
            key={index}
            day={day}
            isSelected={selectedDates.includes(day.date.toISOString().split('T')[0])}
            isPast={isPastDate(day.date)}
            onToggle={onDayToggle}
          />
        ))}
      </div>
    </div>
  );
}