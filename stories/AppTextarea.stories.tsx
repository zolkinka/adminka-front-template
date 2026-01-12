import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppTextarea } from '../src/components/AppTextarea';
import { AppIcon } from '../src/components/AppIcon';

const meta: Meta<typeof AppTextarea> = {
  title: 'Example/AppTextarea',
  component: AppTextarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Значение текстового поля',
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
    readOnly: {
      control: 'boolean',
      description: 'Только для чтения',
    },
    error: {
      control: 'text',
      description: 'Сообщение об ошибке',
    },
    rows: {
      control: 'number',
      description: 'Количество строк',
    },
    autoResize: {
      control: 'boolean',
      description: 'Автоматическое изменение высоты',
    },
    maxLength: {
      control: 'number',
      description: 'Максимальная длина текста',
    },
    minRows: {
      control: 'number',
      description: 'Минимальное количество строк (для autoResize)',
    },
    maxRows: {
      control: 'number',
      description: 'Максимальное количество строк (для autoResize)',
    },
    resize: {
      control: 'select',
      options: ['none', 'both', 'horizontal', 'vertical'],
      description: 'Тип изменения размера',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Базовая история
export const Default: Story = {
  args: {
    label: 'Описание',
    placeholder: 'Введите описание...',
    value: '',
  },
};

// С значением
export const WithValue: Story = {
  args: {
    label: 'Комментарий',
    value: 'Это пример текста в многострочном поле. Здесь может быть довольно длинный текст, который занимает несколько строк.',
    placeholder: 'Введите комментарий...',
  },
};

// С ограничением символов
export const WithMaxLength: Story = {
  args: {
    label: 'Краткое описание',
    value: 'Текст с ограничением',
    maxLength: 100,
    placeholder: 'Максимум 100 символов...',
  },
};

// С автоматическим изменением размера
export const AutoResize: Story = {
  args: {
    label: 'Автоматический размер',
    value: '',
    autoResize: true,
    minRows: 2,
    maxRows: 8,
    placeholder: 'Поле автоматически увеличивается по мере ввода текста...',
  },
};

// С иконкой
export const WithIcon: Story = {
  args: {
    label: 'Сообщение',
    value: '',
    placeholder: 'Введите сообщение...',
    rightIcon: <AppIcon icon="send" size={20} />,
  },
};

// С ошибкой
export const WithError: Story = {
  args: {
    label: 'Поле с ошибкой',
    value: 'Неверный текст',
    error: 'Это поле содержит недопустимые символы',
    placeholder: 'Введите корректный текст...',
  },
};

// Отключенное
export const Disabled: Story = {
  args: {
    label: 'Отключенное поле',
    value: 'Этот текст нельзя редактировать',
    disabled: true,
    placeholder: 'Отключенное поле...',
  },
};

// Только для чтения
export const ReadOnly: Story = {
  args: {
    label: 'Только для чтения',
    value: 'Этот текст можно только читать, но нельзя редактировать',
    readOnly: true,
  },
};

// Обязательное поле
export const Required: Story = {
  args: {
    label: 'Обязательное поле',
    required: true,
    placeholder: 'Это поле обязательно для заполнения...',
    value: '',
  },
};

// Разные размеры
export const DifferentSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px' }}>
      <AppTextarea
        label="Маленькое поле (2 строки)"
        rows={2}
        placeholder="2 строки..."
        value=""
      />
      
      <AppTextarea
        label="Среднее поле (4 строки)"
        rows={4}
        placeholder="4 строки..."
        value=""
      />
      
      <AppTextarea
        label="Большое поле (8 строк)"
        rows={8}
        placeholder="8 строк..."
        value=""
      />
    </div>
  ),
};

// Интерактивная история
export const Interactive = () => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleChange = (value: string) => {
    setText(value);
    
    // Простая валидация
    if (value.length > 0 && value.length < 10) {
      setError('Текст должен содержать минимум 10 символов');
    } else if (value.includes('badword')) {
      setError('Текст содерж��т недопустимые слова');
    } else {
      setError('');
    }
  };

  const handleClear = () => {
    setText('');
    setError('');
  };

  const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length;

  return (
    <div style={{ width: '400px', padding: '20px' }}>
      <h3>Интерактивная Textarea</h3>
      
      <AppTextarea
        label="Отзыв о продукте"
        value={text}
        onChange={handleChange}
        placeholder="Напишите ваш отзыв..."
        autoResize
        minRows={3}
        maxRows={10}
        maxLength={500}
        error={error}
        required
      />
      
      <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
        <p><strong>Символов:</strong> {text.length}/500</p>
        <p><strong>Слов:</strong> {wordCount}</p>
        <p><strong>Строк:</strong> {text.split('\n').length}</p>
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

// Разные типы изменения размера
export const ResizeOptions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px' }}>
      <AppTextarea
        label="Без изменения размера"
        resize="none"
        placeholder="Размер нельзя изменить..."
        value=""
        rows={3}
      />
      
      <AppTextarea
        label="Вертикальное изменение"
        resize="vertical"
        placeholder="Можно изменить высоту..."
        value=""
        rows={3}
      />
      
      <AppTextarea
        label="Горизонтальное изменение"
        resize="horizontal"
        placeholder="Можно изменить ширину..."
        value=""
        rows={3}
      />
      
      <AppTextarea
        label="Двунаправленное изменение"
        resize="both"
        placeholder="Можно изменить и высоту, и ширину..."
        value=""
        rows={3}
      />
    </div>
  ),
};