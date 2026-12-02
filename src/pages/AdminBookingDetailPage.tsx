import { useNavigate, useParams } from 'react-router-dom';
import './AdminDetailPage.css';

export default function AdminBookingDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const handleBack = () => {
    navigate('/admin');
  };

  if (!id) {
    return null;
  }

  // В будущем здесь будет загрузка деталей конкретной записи
  // const [booking, setBooking] = useState<Booking | null>(null);
  // useEffect(() => { ... }, [id]);

  return (
    <div className="page-container admin-detail-page">
      {/* Верхняя розовая плашка с заголовком */}
      <div className="top-panel">
        <span>Подтверждённая запись</span>
      </div>

      {/* Основной контент */}
      <div className="detail-content">
        <div className="detail-placeholder">
          <svg className="placeholder-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <path d="M8 14h8" />
            <path d="M8 18h5" />
          </svg>
          <p className="placeholder-text">Детали подтверждённой записи #{id}</p>
          <p className="placeholder-hint">Здесь будет информация о записи: имя, дата, время, формат, контакты и кнопки управления</p>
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