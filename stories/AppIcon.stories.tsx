import type { Meta, StoryObj } from '@storybook/react';
import { AppIcon, type IconName, getAvailableIcons } from '../src/components/AppIcon';

const meta: Meta<typeof AppIcon> = {
  title: 'Components/AppIcon',
  component: AppIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: { type: 'select' },
      options: getAvailableIcons(),
      description: 'Название иконки из дизайн-системы',
    },
    size: {
      control: { type: 'number', min: 12, max: 128, step: 4 },
      description: 'Размер иконки в пикселях',
    },
    color: {
      control: { type: 'color' },
      description: 'Цвет иконки (работает только для монохромных)',
    },
    ariaLabel: {
      control: { type: 'text' },
      description: 'Метка для accessibility',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Базовая story
export const Default: Story = {
  args: {
    icon: 'search',
    size: 24,
  },
};

// Разные размеры
export const Small: Story = {
  args: {
    icon: 'search',
    size: 16,
  },
};

export const Medium: Story = {
  args: {
    icon: 'search',
    size: 24,
  },
};

export const Large: Story = {
  args: {
    icon: 'search',
    size: 48,
  },
};

// С цветом
export const WithColor: Story = {
  args: {
    icon: 'user',
    size: 32,
    color: '#FF5722',
  },
};

export const BlueIcon: Story = {
  args: {
    icon: 'mail',
    size: 32,
    color: '#2196F3',
  },
};

// Цветные иконки (логотипы)
export const GoogleLogo: Story = {
  args: {
    icon: 'google',
    size: 32,
  },
};

export const YandexLogo: Story = {
  args: {
    icon: 'yandex',
    size: 32,
  },
};

export const AppleLogo: Story = {
  args: {
    icon: 'apple',
    size: 32,
  },
};

// Галерея всех иконок
export const AllIcons: Story = {
  render: () => {
    const allIcons = getAvailableIcons();
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: '16px',
          padding: '20px',
          maxWidth: '1200px',
        }}
      >
        {allIcons.map((iconName) => (
          <div
            key={iconName}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              padding: '12px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: '#fff',
            }}
          >
            <AppIcon icon={iconName as IconName} size={32} />
            <span
              style={{
                fontSize: '11px',
                textAlign: 'center',
                color: '#666',
                wordBreak: 'break-word',
              }}
            >
              {iconName}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

// Демонстрация перекрашивания
export const ColorVariants: Story = {
  render: () => {
    const colors = ['#000000', '#FF5722', '#2196F3', '#4CAF50', '#FFC107', '#9C27B0'];
    return (
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
          padding: '20px',
        }}
      >
        {colors.map((color) => (
          <div
            key={color}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <AppIcon icon="search" size={32} color={color} />
            <span style={{ fontSize: '11px', color: '#666' }}>{color}</span>
          </div>
        ))}
      </div>
    );
  },
};

// В списке / таблице
export const InList: Story = {
  render: () => {
    const items = [
      { icon: 'user', text: 'Профиль пользователя' },
      { icon: 'mail', text: 'Сообщения' },
      { icon: 'calendar', text: 'Календарь' },
      { icon: 'setting', text: 'Настройки' },
      { icon: 'logout', text: 'Выйти' },
    ];
    return (
      <div style={{ width: '300px', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden' }}>
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderBottom: index < items.length - 1 ? '1px solid #e0e0e0' : 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f5f5f5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <AppIcon icon={item.icon as IconName} size={20} color="#666" />
            <span style={{ color: '#333' }}>{item.text}</span>
          </div>
        ))}
      </div>
    );
  },
};

// Навигационные иконки
export const NavigationIcons: Story = {
  render: () => {
    const navIcons: IconName[] = ['direction-left', 'direction-right', 'direction-up', 'direction-down'];
    return (
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
          padding: '20px',
        }}
      >
        {navIcons.map((icon) => (
          <button
            key={icon}
            style={{
              width: '48px',
              height: '48px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f5f5f5';
              e.currentTarget.style.borderColor = '#2196F3';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#fff';
              e.currentTarget.style.borderColor = '#e0e0e0';
            }}
          >
            <AppIcon icon={icon} size={24} color="#333" />
          </button>
        ))}
      </div>
    );
  },
};

// Кнопки действий
export const ActionButtons: Story = {
  render: () => {
    const actions: Array<{ icon: IconName; label: string; color: string }> = [
      { icon: 'plus', label: 'Добавить', color: '#4CAF50' },
      { icon: 'edit', label: 'Редактировать', color: '#2196F3' },
      { icon: 'trash', label: 'Удалить', color: '#F44336' },
      { icon: 'check', label: 'Подтвердить', color: '#4CAF50' },
    ];
    return (
      <div
        style={{
          display: 'flex',
          gap: '12px',
          padding: '20px',
        }}
      >
        {actions.map((action) => (
          <button
            key={action.icon}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              border: `1px solid ${action.color}`,
              borderRadius: '6px',
              backgroundColor: '#fff',
              color: action.color,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = action.color;
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#fff';
              e.currentTarget.style.color = action.color;
            }}
          >
            <AppIcon icon={action.icon} size={16} />
            {action.label}
          </button>
        ))}
      </div>
    );
  },
};
