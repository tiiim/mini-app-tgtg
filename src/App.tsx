import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CalendarPage from './pages/CalendarPage'
import TimePage from './pages/TimePage'
import BookingPage from './pages/BookingPage'
import AdminPage from './pages/AdminPage'
import AdminBookingDetailPage from './pages/AdminBookingDetailPage'
import AdminRequestDetailPage from './pages/AdminRequestDetailPage'
import AdminCalendarPage from './pages/AdminCalendarPage'
import AdminSchedulePage from './pages/AdminSchedulePage'
import { AdminRoute } from './components/AdminRoute'

function App() {
  return (
    <Routes>
      {/* Пользовательские маршруты */}
      <Route path="/" element={<HomePage />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/time" element={<TimePage />} />
      <Route path="/booking" element={<BookingPage />} />

      {/* Административные маршруты с защитой через AdminRoute */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/bookings/:id" element={<AdminBookingDetailPage />} />
        <Route path="/admin/requests/:id" element={<AdminRequestDetailPage />} />
        <Route path="/admin/calendar" element={<AdminCalendarPage />} />
        <Route path="/admin/schedule" element={<AdminSchedulePage />} />
      </Route>
    </Routes>
  )
}

export default App