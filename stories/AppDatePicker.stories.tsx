import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppDatePicker } from '../src/components/AppDatePicker';

const meta: Meta<typeof AppDatePicker> = {
  title: 'Example/AppDatePicker',
  component: AppDatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'date',
      description: 'Выбранная дата',
    },
    label: {
      control: 'text',
      description: 'Метка поля',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder для поля',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключено ли поле',
    },
    required: {
      control: 'boolean',
      description: 'Обязательное ли поле',
    },
    clearable: {
      control: 'boolean',
      description: 'Можно ли очистить значение',
    },
    error: {
      control: 'text',
      description: 'Сообщение об ошибке',
    },
    dateFormat: {
      control: 'text',
      description: 'Формат отображения даты',
    },
    minDate: {
      control: 'date',
      description: 'Минимальная дата',
    },
    maxDate: {
      control: 'date',
      description: 'Максимальная дата',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Базовая история
export const Default: Story = {
  args: {
    label: 'Дата',
    placeholder: 'Выберите дату',
  },
};

// С выбранной датой
export const WithValue: Story = {
  args: {
    label: 'Дата рождения',
    value: new Date('1990-06-15'),
    placeholder: 'Выберите дату',
  },
};

// С возможностью очистки
export const Clearable: Story = {
  args: {
    label: 'Дата события',
    value: new Date(),
    clearable: true,
    placeholder: 'Выберите дату',
  },
};

// С ограничениями даты
export const WithDateRange: Story = {
  args: {
    label: 'Дата в диапазоне',
    minDate: new Date(new Date().setDate(new Date().getDate() - 30)), // 30 дней назад
    maxDate: new Date(new Date().setDate(new Date().getDate() + 30)), // 30 дней вперед
    placeholder: 'Выберите дату в диапазоне',
  },
};

// С ошибкой
export const WithError: Story = {
  args: {
    label: 'Дата с ошибкой',
    error: 'Пожалуйста, выберите корректную дату',
    placeholder: 'Выберите дату',
  },
};

// Отключенный
export const Disabled: Story = {
  args: {
    label: 'Отключенное поле',
    value: new Date(),
    disabled: true,
    placeholder: 'Выбери��е дату',
  },
};

// Обязательное поле
export const Required: Story = {
  args: {
    label: 'Обязательная дата',
    required: true,
    placeholder: 'Выберите дату',
  },
};

// Интерактивная история
export const Interactive = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [error, setError] = useState<string>('');

  const handleDateChange = (date: Date | undefined) => {
    setSelectedDate(date);
    
    // Простая валидация
    if (date && date > new Date()) {
      setError('Дата не может быть в будущем');
    } else {
      setError('');
    }
  };

  const handleClear = () => {
    setSelectedDate(undefined);
    setError('');
  };

  return (
    <div style={{ width: '300px', padding: '20px' }}>
      <h3>Интерактивный DatePicker</h3>
      
      <AppDatePicker
        label="Дата события"
        value={selectedDate}
        onChange={handleDateChange}
        clearable
        placeholder="Выберите дату"
        error={error}
        maxDate={new Date()} // Не позволяем выбирать будущие даты
      />
      
      <div style={{ marginTop: '20px' }}>
        <p><strong>Выбранная дата:</strong> {selectedDate ? selectedDate.toLocaleDateString('ru-RU') : 'Не выбрана'}</p>
        {error && <p style={{ color: 'red' }}><strong>Ошибка:</strong> {error}</p>}
      </div>
      
      <button 
        onClick={handleClear}
        style={{ 
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: '#f0f0f0',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Очистить
      </button>
    </div>
  );
};

// С различными форматами даты
export const DifferentFormats: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '300px' }}>
      <AppDatePicker
        label="Формат DD.MM.YYYY"
        dateFormat="DD.MM.YYYY"
        value={new Date()}
        placeholder="Выберите дату"
      />
      
      <AppDatePicker
        label="Формат MM/DD/YYYY"
        dateFormat="MM/DD/YYYY"
        value={new Date()}
        placeholder="Выберите дату"
      />
      
      <AppDatePicker
        label="Формат YYYY-MM-DD"
        dateFormat="YYYY-MM-DD"
        value={new Date()}
        placeholder="Выберите дату"
      />
    </div>
  ),
};