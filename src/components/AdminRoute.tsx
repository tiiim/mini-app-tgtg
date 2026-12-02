import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Компонент защиты административных маршрутов
// Проверяет роль пользователя перед рендером дочерних элементов (через Outlet)
export function AdminRoute() {
  const { role, isLoading } = useAuth();

  // Пока загружается авторизация — не показываем ничего
  if (isLoading) {
    return null;
  }

  // Если не администратор — редирект на главную
  if (role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  // Рендерим вложенные маршруты через Outlet
  return <Outlet />;
}