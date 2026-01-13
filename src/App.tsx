import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from '@/providers/StoreProvider';
import { NotificationsProvider } from '@/components/AppNotifications';
import 'crm-ui/style.css';
import '@/pages/pages.css';
import './App.css'
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { AppLayout } from '@/components/AppLayout';
import { Dashboard } from '@/pages/Dashboard';
import { RolesPage } from '@/pages/Roles';
import { ForbiddenPage } from '@/pages/Forbidden';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="home" element={<Home />} />
          <Route path="roles" element={<RolesPage />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/403" element={<ForbiddenPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <StoreProvider>
      <NotificationsProvider defaultPosition="top-right" defaultTimeout={5000}>
        <AppRouter />
      </NotificationsProvider>
    </StoreProvider>
  );
}

export default App;