import React from 'react';
import { observer } from 'mobx-react-lite';
import { Navigate, useLocation } from 'react-router-dom';
import { useStores } from '@/hooks/useStores';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
}

export const ProtectedRoute = observer<ProtectedRouteProps>(({ 
  children, 
  requiredPermission 
}) => {
  const { authStore } = useStores();
  const location = useLocation();

  // Если пользователь не авторизован, перенаправляем на логин
  if (!authStore.isAuthenticated) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  // Если пользователь ещё не загружен (короткое окно после login) — не делать ранний redirect по permissions
  if (requiredPermission && authStore.isAuthenticated && !authStore.user) {
    return <div style={{ padding: 24, textAlign: 'center' }}>Загрузка…</div>;
  }

  // Если требуется определенное разрешение и у пользователя его нет
  if (requiredPermission && !authStore.hasPermission(requiredPermission)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
});