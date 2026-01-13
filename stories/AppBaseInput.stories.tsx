import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppBaseInput } from '../src/components/AppBaseInput';

const meta: Meta<typeof AppBaseInput> = {
  title: 'Components/AppBaseInput',
  component: AppBaseInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Значение инпута',
    },
    mask: {
      control: 'text',
      description: 'Маска для ввода (строка, объект или RegExp)',
    },
    error: {
      control: 'text',
      description: 'Текст ошибки',
    },
    placeholder: {
      control: 'text',
      description: 'Плейсхолдер',
    },
    label: {
      control: 'text',
      description: 'Лейбл поля',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключенное состояние',
    },
    required: {
      control: 'boolean',
      description: 'Обязательное поле',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'tel', 'number', 'password'],
      description: 'Тип инпута',
    },
    onChange: {
      action: 'changed',
      description: 'Обработчик изменения значения',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Базовый инпут
export const Default: Story = {
  args: {
    label: 'Имя пользователя',
    value: '',
    placeholder: 'Введите имя',
  },
};

// С заполненным значением
export const Filled: Story = {
  args: {
    label: 'Email',
    value: 'user@example.com',
    type: 'email',
  },
};

// С ошибкой
export const WithError: Story = {
  args: {
    label: 'Пароль',
    value: '123',
    error: 'Пароль должен содержать минимум 8 символов',
    type: 'password',
  },
};

// Обязательное поле
export const Required: Story = {
  args: {
    label: 'Фамилия',
    value: '',
    required: true,
    placeholder: 'Введите фамилию',
  },
};

// Отключенное состояние
export const Disabled: Story = {
  args: {
    label: 'Статус',
    value: 'Неактивен',
    disabled: true,
  },
};

// С маской телефона
export const PhoneMask: Story = {
  args: {
    label: 'Телефон',
    value: '',
    mask: '+7 (000) 000-00-00',
    placeholder: '+7 (___) ___-__-__',
    type: 'tel',
  },
};

// С маской даты
export const DateMask: Story = {
  args: {
    label: 'Дата рождения',
    value: '',
    mask: '00.00.0000',
    placeholder: 'ДД.ММ.ГГГГ',
  },
};

// Числовой инпут
export const NumberInput: Story = {
  args: {
    label: 'Возраст',
    value: '',
    type: 'number',
    placeholder: 'Введите возраст',
  },
};

// Интерактивный пример
export const Interactive: Story = {
  render: () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [age, setAge] = useState<string | number>('');

    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');

    const validateName = (value: string) => {
      if (value.length > 0 && value.length < 2) {
        setNameError('Имя должно содержать минимум 2 символа');
      } else {
        setNameError('');
      }
    };

    const validateEmail = (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.length > 0 && !emailRegex.test(value)) {
        setEmailError('Некорректный формат email');
      } else {
        setEmailError('');
      }
    };

    return (
      <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <AppBaseInput
          label="Имя"
          value={name}
          error={nameError}
          required
          placeholder="Введите имя"
          onChange={(value) => {
            const stringValue = String(value);
            setName(stringValue);
            validateName(stringValue);
          }}
        />

        <AppBaseInput
          label="Email"
          value={email}
          error={emailError}
          type="email"
          placeholder="user@example.com"
          onChange={(value) => {
            const stringValue = String(value);
            setEmail(stringValue);
            validateEmail(stringValue);
          }}
        />

        <AppBaseInput
          label="Телефон"
          value={phone}
          mask="+7 (000) 000-00-00"
          placeholder="+7 (___) ___-__-__"
          type="tel"
          onChange={(value) => setPhone(String(value))}
        />

        <AppBaseInput
          label="Возраст"
          value={age}
          type="number"
          placeholder="Введите возраст"
          onChange={(value) => setAge(value)}
        />

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h4>Текущие значения:</h4>
          <p><strong>Имя:</strong> {name || 'не заполнено'}</p>
          <p><strong>Email:</strong> {email || 'не заполнено'}</p>
          <p><strong>Телефон:</strong> {phone || 'не заполнено'}</p>
          <p><strong>Возраст:</strong> {age || 'не заполнено'}</p>
        </div>
      </div>
    );
  },
};

// Различные маски
export const MaskExamples: Story = {
  render: () => {
    const [phone, setPhone] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [card, setCard] = useState('');

    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        padding: '20px'
      }}>
        <AppBaseInput
          label="Телефон"
          value={phone}
          mask="+7 (000) 000-00-00"
          placeholder="+7 (___) ___-__-__"
          onChange={(value) => setPhone(String(value))}
        />

        <AppBaseInput
          label="Дата"
          value={date}
          mask="00.00.0000"
          placeholder="ДД.ММ.ГГГГ"
          onChange={(value) => setDate(String(value))}
        />

        <AppBaseInput
          label="Время"
          value={time}
          mask="00:00"
          placeholder="ЧЧ:ММ"
          onChange={(value) => setTime(String(value))}
        />

        <AppBaseInput
          label="Номер карты"
          value={card}
          mask="0000 0000 0000 0000"
          placeholder="____ ____ ____ ____"
          onChange={(value) => setCard(String(value))}
        />
      </div>
    );
  },
};
