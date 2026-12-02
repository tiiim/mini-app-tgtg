import { useNavigate, useParams } from 'react-router-dom';
import './AdminDetailPage.css';

export default function AdminRequestDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const handleBack = () => {
    navigate('/admin');
  };

  if (!id) {
    return null;
  }

  // В будущем здесь будет загрузка деталей конкретной заявки
  // const [request, setRequest] = useState<Booking | null>(null);
  // useEffect(() => { ... }, [id]);

  return (
    <div className="page-container admin-detail-page">
      {/* Верхняя розовая плашка с заголовком */}
      <div className="top-panel">
        <span>Заявка ожидает подтверждения</span>
      </div>

      {/* Основной контент */}
      <div className="detail-content">
        <div className="detail-placeholder">
          <svg className="placeholder-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="placeholder-text">Детали заявки #{id}</p>
          <p className="placeholder-hint">Здесь будет информация о заявке: имя, дата, время, формат, контакты и кнопки «Подтвердить» / «Отклонить»</p>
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