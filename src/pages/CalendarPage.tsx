import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateMonthCalendar } from '../utils/calendarUtils';
import { BOOKING_START_DATE } from '../data/availability';
import { formatDateKey } from '../data/availability';
import MonthCalendar from '../components/MonthCalendar';
import './CalendarPage.css';

export default function CalendarPage() {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    // Начинаем с текущего месяца или BOOKING_START_DATE
    if (BOOKING_START_DATE) {
      const date = new Date(BOOKING_START_DATE);
      date.setDate(1);
      return date;
    }
    const now = new Date();
    now.setDate(1);
    return now;
  });

  // Генерируем данные для текущего месяца
  const monthData = useMemo(() =>
    generateMonthCalendar(currentMonth.getFullYear(), currentMonth.getMonth(), null),
    [currentMonth]
  );

  // Проверяем, можно ли перейти к предыдущему месяцу
  const canGoPrev = useMemo(() => {
    const today = new Date();
    today.setDate(1);
    today.setHours(0, 0, 0, 0);
    const prevMonth = new Date(currentMonth);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    prevMonth.setDate(1);
    return prevMonth >= today;
  }, [currentMonth]);

  // Проверяем, есть ли доступные даты в следующих месяцах (для кнопки "вперёд")
  const canGoNext = useMemo(() => {
    const nextMonth = new Date(currentMonth);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    nextMonth.setDate(1);
    // Проверяем 6 месяцев вперёд
    for (let i = 0; i < 6; i++) {
      const checkMonth = new Date(nextMonth);
      checkMonth.setMonth(checkMonth.getMonth() + i);
      const data = generateMonthCalendar(checkMonth.getFullYear(), checkMonth.getMonth(), null);
      if (data.availableCount > 0) return true;
    }
    return false;
  }, [currentMonth]);

  const handleDaySelect = useCallback((date: Date) => {
    // Форматируем дату в YYYY-MM-DD и переходим на страницу выбора времени
    const dateKey = formatDateKey(date);
    navigate(`/time?date=${dateKey}`);
  }, [navigate]);

  const handlePrevMonth = () => {
    if (canGoPrev) {
      setCurrentMonth(prev => {
        const next = new Date(prev);
        next.setMonth(next.getMonth() - 1);
        return next;
      });
    }
  };

  const handleNextMonth = () => {
    if (canGoNext) {
      setCurrentMonth(prev => {
        const next = new Date(prev);
        next.setMonth(next.getMonth() + 1);
        return next;
      });
    }
  };

  const handleClose = () => {
    window.history.back();
  };

  const formatMonthYear = (date: Date) => {
    return `${date.toLocaleString('ru-RU', { month: 'long' })} ${date.getFullYear()}`;
  };

  return (
    <div className="page-container calendar-page">
      {/* Верхняя розовая плашка */}
      <div className="top-panel">
        <span>Время за вами!</span>
      </div>

      {/* Заголовок и кнопка закрытия */}
      <div className="header-row">
        <h1 className="page-title">Выбор даты</h1>
        <button
          type="button"
          className="close-button"
          onClick={handleClose}
          aria-label="Закрыть календарь и вернуться на главную"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Навигация месяца */}
      <div className="month-navigation">
        <button
          type="button"
          className="nav-button prev"
          onClick={handlePrevMonth}
          disabled={!canGoPrev}
          aria-label="Предыдущий месяц"
          aria-disabled={!canGoPrev}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="current-month-title">
          {formatMonthYear(currentMonth)}
        </div>
        <button
          type="button"
          className="nav-button next"
          onClick={handleNextMonth}
          disabled={!canGoNext}
          aria-label="Следующий месяц"
          aria-disabled={!canGoNext}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Инструкция */}
      <div className="instruction">
        Нажмите на выделенную дату.<br />
        Остальные дни пока недоступны.
      </div>

      {/* Один календарь */}
      <div className="calendar-wrapper">
        <MonthCalendar
          monthData={monthData}
          onDaySelect={handleDaySelect}
        />
      </div>

      {/* Легенда */}
      <div className="legend">
        <div className="legend-item">
          <span className="legend-dot available" aria-hidden="true"></span>
          <span>Можно выбрать</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot unavailable" aria-hidden="true"></span>
          <span>Недоступно</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot past" aria-hidden="true"></span>
          <span>Прошедшие</span>
        </div>
      </div>

      {/* Нижний отступ для безопасной прокрутки */}
      <div className="bottom-spacer" />
    </div>
  );
}