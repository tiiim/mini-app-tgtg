import { MonthCalendarData } from '../utils/calendarUtils';
import CalendarDay from './CalendarDay';
import './MonthCalendar.css';

interface MonthCalendarProps {
  monthData: MonthCalendarData;
  onDaySelect: (date: Date) => void;
}

const WEEK_DAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

export default function MonthCalendar({ monthData, onDaySelect }: MonthCalendarProps) {
  const { monthName, year, days, availableCount } = monthData;

  return (
    <div className="month-calendar">
      <header className="month-header">
        <h2 className="month-title">{monthName} {year}</h2>
        <span className="month-badge">
          {availableCount > 0 ? `${availableCount} дн${getDaySuffix(availableCount)}` : 'Нет дат'}
        </span>
      </header>

      <div className="week-days" role="row" aria-label="Дни недели">
        {WEEK_DAYS.map((day, index) => (
          <div key={index} className="week-day" role="columnheader">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid" role="grid" aria-label={`${monthName} ${year}`}>
        {days.map((day, index) => (
          <CalendarDay
            key={index}
            day={day}
            onSelect={onDaySelect}
          />
        ))}
      </div>
    </div>
  );
}

function getDaySuffix(count: number): string {
  if (count % 10 === 1 && count % 100 !== 11) return 'ь';
  if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) return 'я';
  return 'ей';
}