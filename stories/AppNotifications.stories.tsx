import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { NotificationsProvider, useNotifications, type NotificationPosition } from '../src/components/AppNotifications/NotificationsProvider';
import { AppButton } from '../src/components/AppButton';

const meta: Meta = {
  title: 'Components/NotificationsSystem',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Интерактивная демонстрация NotificationsProvider + useNotifications.'
      }
    }
  }
};

export default meta;

type Story = StoryObj<typeof meta>;

// Вспомогательный компонент для демонстрации
const DemoArea: React.FC = () => {
  const { show, clearAll, clearPosition, notifications } = useNotifications();
  const [counter, setCounter] = useState(1);

  const add = (data: Parameters<typeof show>[0]) => {
    show(data);
    setCounter(c => c + 1);
  };

  const addAutoSuccess = () => add({
    color: 'green',
    title: 'Успех',
    description: 'Операция выполнена успешно',
    icon: 'check-circle'
  });

  const addStickyError = () => add({
    color: 'red',
    title: 'Ошибка',
    description: 'Сервер недоступен. Это уведомление не закроется автоматически.',
    icon: 'alert-circle',
    timeout: null
  });

  const addWarningCenter = () => add({
    color: 'yellow',
    title: 'Внимание',
    description: 'Обратите внимание на возможные ограничения.',
    icon: 'alert',
    position: 'top-center'
  });

  const addInfoBottom = () => add({
    color: 'primary',
    title: 'Информация',
    description: 'Дополнительные сведения доступны в разделе помощи.',
    icon: 'information',
    position: 'bottom-left'
  });

  const addSequential = () => {
    const pos: NotificationPosition[] = ['top-left','top-center','top-right','bottom-right','bottom-center','bottom-left'];
    const p = pos[Math.floor(Math.random()*pos.length)];
    add({
      color: 'secondary',
      title: `#${counter} (${p})`,
      description: 'Случайная позиция для проверки стэка',
      icon: 'bell',
      position: p,
      timeout: 2500
    });
  };

  const groups: Record<NotificationPosition, number> = {
    'top-left': 0,'top-center': 0,'top-right': 0,'bottom-left': 0,'bottom-center': 0,'bottom-right': 0
  };
  notifications.forEach(n => { groups[n.position]++; });

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif', minHeight: '100vh', background: '#f8fafc' }}>
      <h2 style={{ marginTop: 0 }}>NotificationsProvider демо</h2>
      <p style={{ maxWidth: 720 }}>Ниже представлены кнопки для генерации разных типов уведомлений. Зеленые/инфо автоматически закрываются, ошибка остаётся до закрытия вручную. Можно протестировать лимиты, позиции и очистку.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <AppButton variant="filled" color="green" onClick={addAutoSuccess}>Успех</AppButton>
        <AppButton variant="filled" color="red" onClick={addStickyError}>Ошибка (sticky)</AppButton>
        <AppButton variant="filled" color="yellow" onClick={addWarningCenter}>Предупреждение (top-center)</AppButton>
        <AppButton variant="filled" color="primary" onClick={addInfoBottom}>Инфо (bottom-left)</AppButton>
        <AppButton variant="outlined" color="secondary" onClick={addSequential}>Случайная позиция</AppButton>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
        <AppButton variant="outlined" color="red" onClick={() => clearAll()}>Очистить все</AppButton>
        { (Object.keys(groups) as NotificationPosition[]).map(pos => (
          <AppButton key={pos} variant="outlined" color="secondary" onClick={() => clearPosition(pos)} disabled={!groups[pos]}>
            Очистить {pos.replace('-', ' ')} ({groups[pos]})
          </AppButton>
        )) }
      </div>

      <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.5 }}>
        <strong>Текущее распределение:</strong>
        <ul style={{ columns: 2, paddingLeft: 18 }}>
          { (Object.keys(groups) as NotificationPosition[]).map(pos => (
            <li key={pos}>{pos}: {groups[pos]}</li>
          )) }
        </ul>
      </div>

      <div style={{ marginTop: 32, fontSize: 12, color: '#64748b' }}>
        <p style={{ margin: 0 }}>По умолчанию timeout = 5000ms, можно переопределить. timeout=null делает уведомление постоянным. clearable наследуется от провайдера, но можно задать индивидуально.</p>
      </div>
    </div>
  );
};

export const Interactive: Story = {
  render: () => (
    <NotificationsProvider defaultTimeout={4000} defaultPosition="top-right" maxPerPosition={5} defaultClearable>
      <DemoArea />
    </NotificationsProvider>
  )
};
