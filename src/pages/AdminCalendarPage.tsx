import { useNavigate } from 'react-router-dom';
import './AdminDetailPage.css';

export default function AdminCalendarPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/admin');
  };

  return (
    <div className="page-container admin-detail-page">
      {/* Верхняя розовая плашка с заголовком */}
      <div className="top-panel">
        <span>Управление календарём</span>
      </div>

      {/* Основной контент */}
      <div className="detail-content">
        <div className="detail-placeholder">
          <svg className="placeholder-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <path d="M9 14h6" />
            <path d="M9 18h4" />
          </svg>
          <p className="placeholder-text">Управление календарём</p>
          <p className="placeholder-hint">Здесь будет календарь для управления доступностью: отметка занятых/свободных дней, блокировка дат, настройка временных слотов</p>
        </div>
      </div>

      {/* Нижний блок с кнопкой назад */}
      <div className="detail-footer">
        <button type="button" className="back-button" onClick={handleBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Назад к списку</span>
        </button>

        <div className="bottom-signature">
          ВАШЕ ВРЕМЯ — ВАШ ВЫБОР
        </div>
      </div>

      <div className="bottom-spacer" />
    </div>
  );
}