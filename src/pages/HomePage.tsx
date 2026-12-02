import { Link } from 'react-router-dom'
import './HomePage.css'

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

export default function HomePage() {
  return (
    <div className="page-container home-page">
      <header className="top-panel">
        <span>Время за вами!</span>
      </header>

      <main className="main-content">
        <Link to="/calendar" className="main-button">
          <CalendarIcon />
          <span>Выбрать день</span>
        </Link>

        <section className="info-panel">
          <div className="info-text">
            <p className="info-title">8 дней на выбор</p>
            <p className="info-subtitle">Ближайшие доступные даты — в июне</p>
          </div>
        </section>

        <p className="center-text">
          Найдите подходящую дату<br />
          в календаре доступных дней.
        </p>
      </main>

      <footer className="bottom-text">
        Только доступные даты, ничего лишнего
      </footer>
    </div>
  )
}