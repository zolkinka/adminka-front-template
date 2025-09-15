// filepath: /Users/kirillzolkin/WebstormProjects/CRM/adminka-booking-front/src/pages/Home.tsx
import { observer } from 'mobx-react-lite';
import { useStores } from '@/hooks/useStores';
import { AppChip } from 'crm-ui';

const HomeComponent = () => {
  const { authStore } = useStores();
  const user = authStore.user;

  if (!user) {
    return (
      <div className="page page-centered">
        <div className="card">
          <h2 className="card-title">Загрузка профиля…</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1 style={{ margin: 0 }}>Добро пожаловать, {user.name}</h1>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <h2 className="card-title">Информация о пользователе</h2>
          <div className="info-grid">
            <div className="info-row">
              <div className="info-label">Имя</div>
              <div className="info-value">{user.name}</div>
            </div>
            <div className="info-row">
              <div className="info-label">Email</div>
              <div className="info-value">{user.email}</div>
            </div>
            <div className="info-row">
              <div className="info-label">Роль</div>
              <div className="info-value">{user.role.name} ({user.role.type})</div>
            </div>
            <div className="info-row">
              <div className="info-label">Проект UUID</div>
              <div className="info-value">{user.project.uuid}</div>
            </div>
            <div className="info-row">
              <div className="info-label">Права</div>
              <div className="info-value" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {user.role.permissions.length === 0 && <span>Нет специальных прав</span>}
                {user.role.permissions.map((perm) => (
                  <AppChip key={perm} label={perm} color="primary" variant="outlined" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Home = observer(HomeComponent);