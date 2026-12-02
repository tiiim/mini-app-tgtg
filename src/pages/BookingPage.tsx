import { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { parseDateKey, getAvailableTimesForDate } from '../data/availableTimes';
import { isDateAvailable } from '../data/availability';
import { formatDateWithWeekday } from '../utils/dateUtils';
import './BookingPage.css';

export interface BookingData {
  date: string;
  startTime: string;
  endTime: string;
  firstName: string;
  lastName: string;
  format: 'offline' | 'online';
  status: 'pending';
}

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Состояние формы
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [format, setFormat] = useState<'offline' | 'online'>('offline');
  const [errors, setErrors] = useState<{ firstName?: string; lastName?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTestMessage, setShowTestMessage] = useState(false);

  // Парсим параметры из URL
  const dateParam = searchParams.get('date');
  const startParam = searchParams.get('start');
  const endParam = searchParams.get('end');

  const selectedDate = useMemo(() => {
    if (!dateParam) return null;
    return parseDateKey(dateParam);
  }, [dateParam]);

  // Валидация параметров при загрузке
  const [isValidParams, setIsValidParams] = useState(true);
  const [redirectTarget, setRedirectTarget] = useState<'calendar' | 'time' | null>(null);

  useEffect(() => {
    // Проверяем наличие всех обязательных параметров
    if (!dateParam || !startParam || !endParam) {
      setIsValidParams(false);
      setRedirectTarget('calendar');
      return;
    }

    // Проверяем корректность даты
    if (!selectedDate) {
      setIsValidParams(false);
      setRedirectTarget('calendar');
      return;
    }

    // Проверяем, что дата не в прошлом
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setIsValidParams(false);
      setRedirectTarget('calendar');
      return;
    }

    // Проверяем, что дата доступна для бронирования
    if (!isDateAvailable(selectedDate)) {
      setIsValidParams(false);
      setRedirectTarget('time');
      return;
    }

    // Проверяем, что время есть в списке доступного для этой даты
    const availableTimes = getAvailableTimesForDate(selectedDate);
    const timeSlot = `${startParam} - ${endParam}`;
    if (!availableTimes.includes(timeSlot)) {
      setIsValidParams(false);
      setRedirectTarget('time');
      return;
    }

    setIsValidParams(true);
    setRedirectTarget(null);
  }, [dateParam, startParam, endParam, selectedDate]);

  // Перенаправление при невалидных параметрах
  useEffect(() => {
    if (!isValidParams && redirectTarget) {
      if (redirectTarget === 'calendar') {
        navigate('/calendar', { replace: true });
      } else if (redirectTarget === 'time' && dateParam) {
        navigate(`/time?date=${dateParam}`, { replace: true });
      }
    }
  }, [isValidParams, redirectTarget, dateParam, navigate]);

  // Форматирование даты для отображения
  const formattedDate = useMemo(() => {
    if (!selectedDate) return '';
    return formatDateWithWeekday(selectedDate);
  }, [selectedDate]);

  // Парсинг времени для отображения
  const timeDisplay = useMemo(() => {
    return `${startParam} - ${endParam}`;
  }, [startParam, endParam]);

  // Обработчик закрытия - возврат на страницу времени
  const handleClose = () => {
    if (dateParam) {
      navigate(`/time?date=${dateParam}`);
    } else {
      navigate('/calendar');
    }
  };

  // Обработчики ввода
  const handleFirstNameChange = (value: string) => {
    setFirstName(value);
    if (errors.firstName) {
      setErrors(prev => ({ ...prev, firstName: undefined }));
    }
  };

  const handleLastNameChange = (value: string) => {
    setLastName(value);
    if (errors.lastName) {
      setErrors(prev => ({ ...prev, lastName: undefined }));
    }
  };

  // Валидация формы
  const validateForm = useCallback((): boolean => {
    const newErrors: { firstName?: string; lastName?: string } = {};
    let isValid = true;

    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();

    if (!trimmedFirstName) {
      newErrors.firstName = 'Введите имя';
      isValid = false;
    }

    if (!trimmedLastName) {
      newErrors.lastName = 'Введите фамилию';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [firstName, lastName]);

  // Формирование объекта заявки
  const createBookingObject = useCallback((): BookingData => {
    return {
      date: dateParam!,
      startTime: startParam!,
      endTime: endParam!,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      format,
      status: 'pending'
    };
  }, [dateParam, startParam, endParam, firstName, lastName, format]);

  // Функция отправки заявки (демо-режим)
  const submitBooking = async (booking: BookingData): Promise<void> => {
    // В будущем здесь будет реальный API вызов
    // await api.createBooking(booking);

    // Демо-режим: имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 800));

    // Логирование для разработки (без персональных данных в продакшене)
    console.log('[Booking] Заявка сформирована:', {
      date: booking.date,
      time: `${booking.startTime} - ${booking.endTime}`,
      format: booking.format,
      status: booking.status
    });
  };

  // Обработчик подтверждения
  const handleSubmit = async () => {
    if (isSubmitting) return;

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const booking = createBookingObject();
      await submitBooking(booking);
      setShowTestMessage(true);
    } catch (error) {
      console.error('[Booking] Ошибка при формировании заявки:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Если параметры невалидны - показываем загрузку (редирект сработает в useEffect)
  if (!isValidParams) {
    return (
      <div className="page-container booking-page">
        <div className="top-panel">
          <span>Время за вами!</span>
        </div>
        <div className="loading">Проверка данных...</div>
      </div>
    );
  }

  // Если даты нет (на всякий случай)
  if (!selectedDate) {
    return (
      <div className="page-container booking-page">
        <div className="top-panel">
          <span>Время за вами!</span>
        </div>
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="page-container booking-page">
      {/* Верхняя розовая плашка */}
      <div className="top-panel">
        <span>Время за вами!</span>
      </div>

      {/* Заголовок и кнопка закрытия */}
      <div className="header-row">
        <h1 className="main-title">
          Осталось только<br />
          подтвердить запись!
        </h1>
        <button
          type="button"
          className="close-button"
          onClick={handleClose}
          aria-label="Закрыть и вернуться к выбору времени"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Карточка выбранной даты и времени */}
      <div className="booking-summary">
        <div className="summary-icon-wrapper">
          <svg className="summary-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
        <div className="summary-info">
          <span className="summary-label">Удобная дата и время:</span>
          <span className="summary-date">{formattedDate}</span>
          <span className="summary-time">{timeDisplay}</span>
        </div>
      </div>

      {/* Основная карточка формы */}
      <div className="booking-form-card">
        {/* Поле имени */}
        <div className="form-row">
          <label htmlFor="firstName" className="form-label">Имя</label>
          <input
            type="text"
            id="firstName"
            className={`form-input ${errors.firstName ? 'error' : ''}`}
            value={firstName}
            onChange={e => handleFirstNameChange(e.target.value)}
            placeholder="Иван"
            autoComplete="given-name"
            required
            aria-invalid={errors.firstName ? 'true' : 'false'}
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            disabled={isSubmitting}
          />
          {errors.firstName && (
            <span id="firstName-error" className="error-message" role="alert">{errors.firstName}</span>
          )}
        </div>

        {/* Поле фамилии */}
        <div className="form-row">
          <label htmlFor="lastName" className="form-label">Фамилия</label>
          <input
            type="text"
            id="lastName"
            className={`form-input ${errors.lastName ? 'error' : ''}`}
            value={lastName}
            onChange={e => handleLastNameChange(e.target.value)}
            placeholder="Иванов"
            autoComplete="family-name"
            required
            aria-invalid={errors.lastName ? 'true' : 'false'}
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            disabled={isSubmitting}
          />
          {errors.lastName && (
            <span id="lastName-error" className="error-message" role="alert">{errors.lastName}</span>
          )}
        </div>

        {/* Переключатель формата */}
        <fieldset className="format-selector">
          <legend className="visually-hidden">Формат встречи</legend>

          <label className="format-option">
            <input
              type="radio"
              name="format"
              value="offline"
              checked={format === 'offline'}
              onChange={() => setFormat('offline')}
              disabled={isSubmitting}
              className="format-radio"
            />
            <span className="format-radio-custom" aria-hidden="true"></span>
            <span className="format-text">
              <span className="format-main">Очно</span>
              <span className="format-sub">(В кабинете)</span>
            </span>
          </label>

          <label className="format-option">
            <input
              type="radio"
              name="format"
              value="online"
              checked={format === 'online'}
              onChange={() => setFormat('online')}
              disabled={isSubmitting}
              className="format-radio"
            />
            <span className="format-radio-custom" aria-hidden="true"></span>
            <span className="format-text">
              <span className="format-main">Онлайн</span>
              <span className="format-sub">(Яндекс телемост)</span>
            </span>
          </label>
        </fieldset>

        {/* Кнопка подтверждения */}
        <button
          type="button"
          className="submit-button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Подтверждение...' : 'Подтвердить запись'}
        </button>

        {/* Тестовое сообщение */}
        {showTestMessage && (
          <div className="test-message" role="status" aria-live="polite">
            Тестовая заявка сформирована. Отправка записи пока не подключена
          </div>
        )}
      </div>

      {/* Нижняя информационная плашка */}
      <div className="booking-notice">
        Ожидайте подтверждения записи<br />
        в течение 24 часов.<br />
        Вам придёт уведомление в чате
      </div>

      {/* Нижний отступ для безопасной прокрутки */}
      <div className="bottom-spacer" />
    </div>
  );
}