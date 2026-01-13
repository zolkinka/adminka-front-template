import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppModal } from '../src/components/AppModal/AppModal';
import { AppButton } from '../src/components/AppButton/AppButton';
import '../src/components/AppBaseInput/AppBaseInput.css';

const meta: Meta<typeof AppModal> = {
  title: 'Components/AppModal',
  component: AppModal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    opened: {
      control: { type: 'boolean' },
      description: 'Открыто ли модальное окно',
    },
    title: {
      control: { type: 'text' },
      description: 'Заголовок модального окна',
    },
    showCloseButton: {
      control: { type: 'boolean' },
      description: 'Показывать ли крестик закрытия',
    },
    closeOnBackdropClick: {
      control: { type: 'boolean' },
      description: 'Закрывать ли по клику на backdrop',
    },
    closeOnEscape: {
      control: { type: 'boolean' },
      description: 'Закрывать ли по нажатию Escape',
    },
    width: {
      control: { type: 'text' },
      description: 'Ширина модального окна',
    },
    maxHeight: {
      control: { type: 'text' },
      description: 'Максимальная высота контента',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper для интерактивного управления
const ModalWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(args.opened || false);

  return (
    <>
      <AppButton onClick={() => setIsOpen(true)}>
        Открыть модальное окно
      </AppButton>
      <AppModal {...args} opened={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

// Default story
export const Default: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Модальное окно',
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Это базовое модальное окно с заголовком и контентом.
        </p>
      </div>
    ),
  },
};

// С крестиком
export const WithCloseButton: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Модальное окно',
    showCloseButton: true,
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Модальное окно с крестиком закрытия в шапке.
        </p>
      </div>
    ),
  },
};

// С футером
export const WithFooter: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Добавление операции',
    showCloseButton: false,
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ 
          backgroundColor: '#f7f7f8', 
          padding: '12px', 
          borderRadius: '20px',
          minHeight: '54px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <span style={{ color: '#767676', fontSize: '14px' }}>Наименование</span>
        </div>
        <div style={{ 
          backgroundColor: '#f7f7f8', 
          padding: '12px', 
          borderRadius: '20px',
          minHeight: '54px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <span style={{ color: '#767676', fontSize: '14px' }}>Код работы</span>
        </div>
        <div style={{ 
          backgroundColor: '#f7f7f8', 
          padding: '12px', 
          borderRadius: '20px',
          minHeight: '54px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <span style={{ color: '#767676', fontSize: '14px' }}>Описание</span>
        </div>
        <div style={{ 
          backgroundColor: '#f7f7f8', 
          padding: '12px', 
          borderRadius: '20px',
          minHeight: '54px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <span style={{ color: '#767676', fontSize: '14px' }}>Стоимость</span>
        </div>
      </div>
    ),
    footer: (
      <div style={{ display: 'flex', gap: '12px', width: '100%', height: '50px' }}>
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          cursor: 'pointer',
        }}>
          <span style={{ 
            color: '#626262', 
            fontSize: '16px', 
            fontWeight: 500,
            fontFamily: 'Onest, sans-serif',
          }}>
            Отмена
          </span>
        </div>
        <AppButton 
          color="primary" 
          variant="filled" 
          style={{ flex: 1, height: '100%' }}
        >
          Сохранить
        </AppButton>
      </div>
    ),
  },
};

// Кастомный header
export const WithCustomHeader: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    header: (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        width: '100%',
      }}>
        <h2 style={{ 
          margin: 0, 
          fontSize: '18px', 
          fontWeight: 500, 
          color: '#5785ef',
          fontFamily: 'Onest, sans-serif',
        }}>
          Кастомная шапка
        </h2>
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '30px',
            height: '30px',
            padding: 0,
            border: 'none',
            backgroundColor: 'transparent',
            color: '#767676',
            fontSize: '24px',
            cursor: 'pointer',
            borderRadius: '50%',
          }}
          onClick={() => {}}
        >
          ×
        </button>
      </div>
    ),
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Этот пример показывает использование кастомного слота header.
        </p>
      </div>
    ),
  },
};

// Длинный контент со скроллом
export const WithLongContent: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Длинный контент',
    showCloseButton: true,
    maxHeight: '400px',
    children: (
      <div>
        {Array.from({ length: 20 }).map((_, i) => (
          <p key={i} style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
            Параграф {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        ))}
      </div>
    ),
  },
};

// Узкое модальное окно
export const Narrow: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Узкое окно',
    showCloseButton: true,
    width: '300px',
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Компактное модальное окно.
        </p>
      </div>
    ),
  },
};

// Широкое модальное окно
export const Wide: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Широкое окно',
    showCloseButton: true,
    width: '600px',
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Широкое модальное окно для большого количества контента.
        </p>
      </div>
    ),
  },
};

// Без закрытия по backdrop
export const NoBackdropClose: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Важное окно',
    showCloseButton: true,
    closeOnBackdropClick: false,
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Это окно можно закрыть только кнопкой или Escape.
        </p>
      </div>
    ),
  },
};

// Без закрытия по Escape
export const NoEscapeClose: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Критичное окно',
    showCloseButton: true,
    closeOnEscape: false,
    children: (
      <div>
        <p style={{ margin: '0 0 12px 0', color: '#434343', fontSize: '14px' }}>
          Это окно нельзя закрыть по Escape, только кнопкой.
        </p>
      </div>
    ),
  },
};
