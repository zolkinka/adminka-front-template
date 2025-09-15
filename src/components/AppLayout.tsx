import { useState, useCallback, useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AppHeader, AppLeftSideMenu, AppButton, AppChip } from 'crm-ui';
import type { MenuItem } from 'crm-ui';
import { observer } from 'mobx-react-lite';
import { useStores } from '@/hooks/useStores';

const menuItems = [
  { id: 'home', label: 'Главная', to: '/' },
  { id: 'users', label: 'Пользователи', to: '/users' },
  { id: 'roles', label: 'Роли', to: '/roles' }
];

export const AppLayout = observer(() => {
  const { authStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(true); // true => expanded

  const user = authStore.user;

  const handleSelect = useCallback((item: MenuItem) => {
    if (item.to) navigate(item.to);
  }, [navigate]);

  const rightContent = useMemo(() => {
    if (!user) return null;
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ textAlign: 'right', lineHeight: 1.2 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{user.name}</div>
          <div style={{ fontSize: 12, opacity: 0.75 }}>{user.email}</div>
        </div>
        <AppChip label={user.role.name || '—'} variant="outlined" color="secondary" />
        <AppButton size="small" variant="outline" color="secondary" onClick={() => authStore.logout()}>Выйти</AppButton>
      </div>
    );
  }, [user, authStore]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', minHeight: 0 }}>
      <AppHeader
        color="primary"
        type="filled"
        left={<div style={{ fontWeight: 600 }}>CRM</div>}
        right={rightContent}
        showMenuToggle
        menuOpen={menuOpen}
        onMenuToggle={(open) => setMenuOpen(open)}
        sticky
      />
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <AppLeftSideMenu
          menuItems={menuItems}
            /* collapsed == !menuOpen */
          collapsed={!menuOpen}
          onCollapsedChange={(c) => setMenuOpen(!c)}
          currentPath={location.pathname}
          onSelect={handleSelect}
          fullHeight
          style={{ borderRight: '1px solid #e5e7eb' }}
        />
        <div style={{ flex: 1, overflow: 'auto', background: '#f5f7fa' }}>
          <div style={{ padding: 24 }}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
});