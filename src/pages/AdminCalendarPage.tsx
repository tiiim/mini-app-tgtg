import { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScheduleDraftProvider, useScheduleDraft } from '../context/ScheduleDraftContext';
import { generateMonthsArray, isPastDate } from '../utils/calendarUtils';
import AdminMonthCalendar from '../components/AdminMonthCalendar';
import CalendarNotice from '../components/CalendarNotice';
import './AdminCalendarPage.css';

/**
 * Внутренний компонент календаря - работает внутри ScheduleDraftProvider
 */
function AdminCalendarInner() {
  const navigate = useNavigate();
  const { draft, getSelectedCount, saveDraft, isLoading } = useScheduleDraft();

  // Генерируем 6 месяцев, начиная с текущего месяца
  const monthsData = useMemo(() => {
    const startDate = new Date();
    startDate.setDate(1); // Начинаем с первого числа текущего месяца
    return generateMonthsArray(startDate, null);
  }, []);

  // Получаем toggleDate из контекста
  const { toggleDate } = useScheduleDraft();

  const handleDayToggleWithContext = useCallback((date: Date) => {
    if (isPastDate(date)) return;
    toggleDate(date);
  }, [toggleDate]);

  const selectedCount = getSelectedCount();

  const handleSelectDates = async () => {
    if (selectedCount === 0) return;

    // Сохраняем черновик перед переходом
    await saveDraft();

    // Переходим на страницу настройки расписания
    navigate('/admin/schedule', { state: { fromCalendar: true } });
  };

  // Не показываем контент пока грузится
  if (isLoading) {
    return (
      <div className="page-container admin-calendar-page">
        <div className="top-panel">
          <span>Календарь</span>
        </div>
        <div className="loading-state" role="status" aria-label="Загрузка календаря">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container admin-calendar-page">
      {/* Верхняя розовая плашка */}
      <div className="top-panel">
        <span>Календарь</span>
      </div>

      {/* Основной прокручиваемый контент */}
      <main className="calendar-main" role="main">
        {/* Информационный баннер */}
        <CalendarNotice />

        {/* Список месяцев */}
        <div className="months-list">
          {monthsData.map((monthData, index) => (
            <AdminMonthCalendar
              key={index}
              monthData={monthData}
              selectedDates={draft.selectedDates}
              onDayToggle={handleDayToggleWithContext}
              isPastDate={isPastDate}
            />
          ))}
        </div>

        {/* Нижний отступ для прилипания кнопки */}
        <div className="bottom-padding" />
      </main>

      {/* Прилипающая кнопка "Выбрать даты" */}
      <footer className="calendar-footer" role="contentinfo">
        <button
          type="button"
          className={`select-dates-button ${selectedCount === 0 ? 'disabled' : ''}`}
          onClick={handleSelectDates}
          disabled={selectedCount === 0}
          aria-disabled={selectedCount === 0}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>
            {selectedCount === 0
              ? 'Выбрать даты'
              : `Выбрать даты (${selectedCount})`}
          </span>
        </button>

        <div className="bottom-signature">
          ВАШЕ ВРЕМЯ — ВАШ ВЫБОР
        </div>
      </footer>
    </div>
  );
}

/**
 * Главный компонент страницы - оборачивает в провайдер контекста
 */
export default function AdminCalendarPage() {
  return (
    <ScheduleDraftProvider>
      <AdminCalendarInner />
    </ScheduleDraftProvider>
  );
}