import './CalendarNotice.css';

export default function CalendarNotice() {
  return (
    <div className="calendar-notice" role="note">
      <div className="notice-line notice-line--primary">
        Можно изменить в любой момент
      </div>
      <div className="notice-line notice-line--secondary">
        Без лишних шагов и ограничений
      </div>
    </div>
  );
}