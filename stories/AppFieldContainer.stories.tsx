import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppFieldContainer } from '../src/components/AppFieldContainer';

const meta: Meta<typeof AppFieldContainer> = {
  title: 'Components/AppFieldContainer',
  component: AppFieldContainer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Лейбл поля',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключенное состояние',
    },
    errored: {
      control: 'boolean',
      description: 'Состояние ошибки',
    },
    focused: {
      control: 'boolean',
      description: 'Состояние фокуса',
    },
    filled: {
      control: 'boolean',
      description: 'Состояние заполненности (влияет на позицию лейбла)',
    },
    errorMessage: {
      control: 'text',
      description: 'Сообщение об ошибке',
    },
    required: {
      control: 'boolean',
      description: 'Обязательное поле (показывает звездочку)',
    },
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Базовая история
export const Default: Story = {
  args: {
    label: 'Имя пользователя',
    children: <input type="text" placeholder="Введите имя" />,
  },
};

// С заполненным значением
export const Filled: Story = {
  args: {
    label: 'Email',
    filled: true,
    children: <input type="email" value="user@example.com" readOnly />,
  },
};

// В фокусе
export const Focused: Story = {
  args: {
    label: 'Телефон',
    focused: true,
    children: <input type="tel" placeholder="Введите телефон" />,
  },
};

// С ошибкой
export const WithError: Story = {
  args: {
    label: 'Пароль',
    errored: true,
    errorMessage: 'Пароль должен содержать минимум 8 символов',
    children: <input type="password" />,
  },
};

// Обязательное поле
export const Required: Story = {
  args: {
    label: 'Фамилия',
    required: true,
    children: <input type="text" />,
  },
};

// Отключенное состояние
export const Disabled: Story = {
  args: {
    label: 'Статус',
    disabled: true,
    filled: true,
    children: <input type="text" value="Неактивен" readOnly />,
  },
};

// Интерактивный пример с состоянием
export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState('');
    const [focused, setFocused] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setValue(newValue);
      
      // Простая валидация для демонстрации
      if (newValue.length > 0 && newValue.length < 3) {
        setError('Минимум 3 символа');
      } else {
        setError('');
      }
    };

    return (
      <div style={{ width: '300px' }}>
        <AppFieldContainer
          label="Интерактивное поле"
          focused={focused}
          filled={value.length > 0}
          errored={error.length > 0}
          errorMessage={error}
          required
          onClick={() => setFocused(true)}
        >
          <input
            type="text"
            value={value}
            onChange={handleChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{ width: '100%' }}
          />
        </AppFieldContainer>
      </div>
    );
  },
};

// С Select элементом
export const WithSelect: Story = {
  args: {
    label: 'Выберите город',
    filled: false,
    children: (
      <select>
        <option value="">Выберите город</option>
        <option value="moscow">Москва</option>
        <option value="spb">Санкт-Петербург</option>
        <option value="ekb">Екатеринбург</option>
      </select>
    ),
  },
};

// С Textarea
export const WithTextarea: Story = {
  args: {
    label: 'Комментарий',
    children: (
      <textarea 
        rows={3} 
        placeholder="Введите комментарий"
        style={{ resize: 'vertical', minHeight: '60px' }}
      />
    ),
  },
};

// Все состояния в одном месте для сравнения
export const AllStates: Story = {
  render: () => (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
      gap: '20px',
      padding: '20px' 
    }}>
      <AppFieldContainer label="По умолчанию">
        <input type="text" />
      </AppFieldContainer>
      
      <AppFieldContainer label="Заполненное" filled>
        <input type="text" value="Текст" readOnly />
      </AppFieldContainer>
      
      <AppFieldContainer label="В фокусе" focused>
        <input type="text" />
      </AppFieldContainer>
      
      <AppFieldContainer 
        label="С ошибкой" 
        errored 
        errorMessage="Поле обязательно для заполнения"
      >
        <input type="text" />
      </AppFieldContainer>
      
      <AppFieldContainer label="Обязательное" required>
        <input type="text" />
      </AppFieldContainer>
      
      <AppFieldContainer label="Отключенное" disabled filled>
        <input type="text" value="Недоступно" readOnly />
      </AppFieldContainer>
    </div>
  ),
};