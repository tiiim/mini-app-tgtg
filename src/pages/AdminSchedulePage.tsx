import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useScheduleDraft } from '../context/ScheduleDraftContext';
import { parseDateKey, getDaySuffix } from '../data/schedule';
import { getMonthGenitive } from '../utils/dateUtils';
import './AdminSchedulePage.css';

export default function AdminSchedulePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { draft, getSelectedCount, saveDraft, setDates } = useScheduleDraft();

  // Получаем даты из query params (при переходе с календаря)
  const fromCalendar = searchParams.get('from') === 'calendar';

  // При заходе с календаря - даты уже в контексте
  // При возврате со страницы настройки времени - восстанавливаем из query params
  useEffect(() => {
    const datesParam = searchParams.get('dates');
    if (datesParam && !fromCalendar) {
      try {
        const dates = datesParam.split(',').map(d => parseDateKey(d));
        setDates(dates);
      } catch {
        // Игнорируем ошибки парсинга
      }
    }
  }, [searchParams, fromCalendar, setDates]);

  const handleBack = () => {
    // Сохраняем черновик перед уходом
    saveDraft();
    navigate('/admin/calendar');
  };

  const handleSaveAndContinue = () => {
    // Сохраняем черновик и переходим к настройке времени
    saveDraft();
    // TODO: Реализовать страницу настройки времени
    // navigate('/admin/schedule/time');
  };

  const selectedCount = getSelectedCount();
  const sortedDates = [...draft.selectedDates].sort();

  return (
    <div className="page-container admin-schedule-page">
      {/* Верхняя розовая плашка */}
      <div className="top-panel">
        <span>Настройка расписания</span>
      </div>

      {/* Основной контент */}
      <div className="schedule-content">
        {/* Информация о выбранных датах */}
        <div className="schedule-summary">
          <h2 className="summary-title">
            Выбрано: {selectedCount} {getDaySuffix(selectedCount)}
          </h2>

          {selectedCount > 0 && (
            <ul className="dates-list" role="list">
              {sortedDates.map((dateStr, index) => {
                const date = parseDateKey(dateStr);
                return (
                  <li key={index} className="date-item">
                    <span className="date-day">
                      {date.getDate()} {getMonthGenitive(date.getMonth())}
                    </span>
                    <span className="date-status">Ожидает настройки времени</span>
                  </li>
                );
              })}
            </ul>
          )}

          {selectedCount === 0 && (
            <div className="empty-state">
              <p>Дни не выбраны</p>
              <p className="empty-hint">Вернитесь в календарь и выберите даты</p>
            </div>
          )}
        </div>
      </div>

      {/* Нижний блок с кнопками */}
      <div className="schedule-footer">
        <button
          type="button"
          className="back-button"
          onClick={handleBack}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Назад к календарю</span>
        </button>

        {selectedCount > 0 && (
          <button
            type="button"
            className="continue-button"
            onClick={handleSaveAndContinue}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
            <span>Настроить время</span>
          </button>
        )}

        <div className="bottom-signature">
          ВАШЕ ВРЕМЯ — ВАШ ВЫБОР
        </div>
      </div>

      <div className="bottom-spacer" />
    </div>
  );
}