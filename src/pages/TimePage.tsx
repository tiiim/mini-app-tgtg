import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { parseDateKey, getAvailableTimesForDate } from '../data/availableTimes';
import { formatDateWithWeekday } from '../utils/dateUtils';
import './TimePage.css';

export default function TimePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isValidDate, setIsValidDate] = useState(true);

  // Парсим дату из URL параметра
  const dateParam = searchParams.get('date');
  const selectedDate = useMemo(() => {
    if (!dateParam) return null;
    return parseDateKey(dateParam);
  }, [dateParam]);

  // Проверяем валидность даты при загрузке
  useEffect(() => {
    if (!dateParam || !selectedDate) {
      setIsValidDate(false);
      return;
    }

    // Проверяем, что дата не в прошлом
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setIsValidDate(false);
      return;
    }

    // Проверяем, что для даты есть доступное время
    const times = getAvailableTimesForDate(selectedDate);
    if (times.length === 0) {
      // Дата валидна, но времени нет - покажем сообщение
      setIsValidDate(true);
      return;
    }

    setIsValidDate(true);
  }, [dateParam, selectedDate]);

  // Перенаправляем на календарь если дата невалидна
  useEffect(() => {
    if (dateParam && selectedDate === null) {
      navigate('/calendar', { replace: true });
    }
  }, [selectedDate, dateParam, navigate]);

  const availableTimes = useMemo(() => {
    if (!selectedDate) return [];
    return getAvailableTimesForDate(selectedDate);
  }, [selectedDate]);

  const handleTimeSelect = (time: string) => {
    // Парсим время начала и окончания из строки "HH:MM - HH:MM"
    const [start, end] = time.split(' - ');
    // Переходим на страницу подтверждения с параметрами
    navigate(`/booking?date=${dateParam}&start=${start}&end=${end}`);
  };

  const handleChangeDay = () => {
    navigate('/calendar');
  };

  const formatDateForDisplay = (date: Date | null): string => {
    if (!date) return '';
    return formatDateWithWeekday(date);
  };

  // Если дата невалидна или нет параметра - показываем загрузку/перенаправление
  if (!dateParam || !selectedDate) {
    return (
      <div className="page-container time-page">
        <div className="top-panel">
          <span>Время за вами!</span>
        </div>
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  // Если дата невалидна (прошедшая или некорректная) - редирект уже сработает
  // Но на случай, рендерим пустую страницу
  if (!isValidDate) {
    return (
      <div className="page-container time-page">
        <div className="top-panel">
          <span>Время за вами!</span>
        </div>
        <div className="loading">Некорректная дата...</div>
      </div>
    );
  }

  return (
    <div className="page-container time-page">
      {/* Верхняя розовая плашка */}
      <div className="top-panel">
        <span>Время за вами!</span>
      </div>

      {/* Главный заголовок */}
      <h1 className="main-title">
        День выбран.<br />
        Время за вами!
      </h1>

      {/* Карточка выбранной даты */}
      <div className="date-card">
        <div className="date-icon-wrapper">
          <svg className="date-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
        <div className="date-info">
          <span className="date-label">Удобная дата</span>
          <span className="date-value">{formatDateForDisplay(selectedDate)}</span>
        </div>
      </div>

      {/* Список доступного времени */}
      <div className="times-list">
        {availableTimes.length > 0 ? (
          availableTimes.map((time, index) => (
            <button
              key={index}
              type="button"
              className="time-button"
              onClick={() => handleTimeSelect(time)}
            >
              {time}
            </button>
          ))
        ) : (
          <div className="no-times-message">
            На эту дату свободного времени пока нет
          </div>
        )}
      </div>

      {/* Нижняя кнопка "Изменить день" */}
      <button
        type="button"
        className="change-day-button"
        onClick={handleChangeDay}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span>Изменить день</span>
      </button>

      {/* Нижняя подпись */}
      <div className="bottom-signature">
        ВАШЕ ВРЕМЯ — ВАШ ВЫБОР
      </div>

      {/* Нижний отступ для безопасной прокрутки */}
      <div className="bottom-spacer" />
    </div>
  );
}