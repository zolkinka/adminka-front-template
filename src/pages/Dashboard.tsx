import React from 'react';
import { observer } from 'mobx-react-lite';
import { useStores } from '@/hooks/useStores';

export const Dashboard: React.FC = observer(() => {
  const { authStore } = useStores();
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginTop: 0 }}>Dashboard</h1>
      {authStore.user && (
        <p style={{ margin: '8px 0' }}>Добро пожаловать, <strong>{authStore.user.name || authStore.user.email}</strong></p>
      )}
    </div>
  );
});

export default Dashboard;
