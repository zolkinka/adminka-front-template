import type { Meta, StoryObj } from '@storybook/react';
import { AppSingleSelect } from '../src/components/AppSingleSelect';
import { useState } from 'react';

const meta: Meta<typeof AppSingleSelect> = {
  title: 'Components/AppSingleSelect',
  component: AppSingleSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
    clearable: {
      control: 'boolean',
    },
    focused: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockOptions = [
  { label: 'Москва', value: 'moscow' },
  { label: 'Санкт-Петербург', value: 'spb' },
  { label: 'Новосибирск', value: 'novosibirsk' },
  { label: 'Екатеринбург', value: 'ekaterinburg' },
  { label: 'Казань', value: 'kazan' },
  { label: 'Нижний Новгород', value: 'nn' },
  { label: 'Челябинск', value: 'chelyabinsk' },
  { label: 'Самара', value: 'samara' },
  { label: 'Омск', value: 'omsk' },
  { label: 'Ростов-на-Дону', value: 'rostov' },
];

export const Default: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const WithValue: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    value: { label: 'Москва', value: 'moscow' },
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Clearable: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    value: { label: 'Москва', value: 'moscow' },
    clearable: true,
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const WithError: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    error: 'Поле обязательно для заполнения',
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Disabled: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    value: { label: 'Москва', value: 'moscow' },
    disabled: true,
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Required: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    required: true,
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const EmptyOptions: Story = {
  args: {
    label: 'Выберите город',
    placeholder: 'Поиск города...',
    options: [],
    onChange: (value) => console.log('Selected:', value),
  },
};

export const AdvancedInteractive: Story = {
  render: () => {
    const [selectedValue, setSelectedValue] = useState<{ label: string; value: string } | undefined>();
    const [actionLog, setActionLog] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const addToLog = (action: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setActionLog(prev => [`[${timestamp}] ${action}`, ...prev.slice(0, 9)]);
    };

    const handleChange = (value: { label: string; value: string } | undefined) => {
      setSelectedValue(value);
      if (value) {
        addToLog(`✅ Выбрано: "${value.label}" (value: ${value.value})`);
      } else {
        addToLog(`🗑️ Значение очищено`);
      }
    };

    const handleFocus = () => {
      addToLog(`🎯 Фокус получен`);
    };

    const handleBlur = () => {
      addToLog(`😴 Фокус потерян`);
    };

    const handleInputChange = (value: string | number) => {
      setSearchQuery(String(value));
      addToLog(`🔍 Поиск: "${value}"`);
    };

    const clearLog = () => {
      setActionLog([]);
    };

    const resetState = () => {
      setSelectedValue(undefined);
      setSearchQuery('');
      setActionLog([]);
      addToLog(`🔄 Состояние сброшено`);
    };

    return (
      <div style={{ padding: '20px', maxWidth: '600px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 20px 0' }}>Продвинутая демонстрация</h3>
            
            <AppSingleSelect
              label="Выберите город"
              placeholder="Начните вводить название..."
              clearable
              value={selectedValue}
              options={mockOptions}
              onChange={handleChange}
              toggleProps={{
                onFocus: handleFocus,
                onBlur: handleBlur,
                onChange: handleInputChange,
              }}
            />

            <div style={{ 
              marginTop: '20px',
              padding: '15px', 
              backgroundColor: '#e8f4fd', 
              borderRadius: '8px',
              border: '1px solid #bee5eb'
            }}>
              <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#0c5460' }}>
                📊 Текущее состояние
              </h4>
              <div style={{ fontSize: '13px' }}>
                <p style={{ margin: '5px 0' }}>
                  <strong>Выбранное значение:</strong> {
                    selectedValue 
                      ? `${selectedValue.label} (${selectedValue.value})` 
                      : '❌ Не выбрано'
                  }
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Текущий поисковый запрос:</strong> {searchQuery || '❌ Пустой'}
                </p>
              </div>
            </div>

            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
              <button 
                onClick={resetState}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                🔄 Сбросить состояние
              </button>
              <button 
                onClick={clearLog}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                🗑️ Очистить лог
              </button>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '250px' }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: '14px' }}>📝 Лог действий</h4>
            <div style={{
              maxHeight: '300px',
              overflowY: 'auto',
              backgroundColor: '#f8f9fa',
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              padding: '10px',
              fontSize: '12px',
              fontFamily: 'monospace'
            }}>
              {actionLog.length === 0 ? (
                <div style={{ color: '#6c757d', fontStyle: 'italic' }}>
                  Лог пуст. Взаимодействуйте с компонентом...
                </div>
              ) : (
                actionLog.map((log, index) => (
                  <div 
                    key={index} 
                    style={{ 
                      marginBottom: '4px',
                      paddingBottom: '4px',
                      borderBottom: index === actionLog.length - 1 ? 'none' : '1px solid #e9ecef'
                    }}
                  >
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: '#fff3cd', 
          borderRadius: '8px',
          border: '1px solid #ffeaa7'
        }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#856404' }}>
            🧪 Сценарии для тестирования:
          </h4>
          <ol style={{ margin: '0', paddingLeft: '20px', fontSize: '13px', color: '#856404' }}>
            <li>Кликните по полю - должен открыться dropdown</li>
            <li>Введите "Мос" - список отфильтруется</li>
            <li>Выберите "Москва" - dropdown закроется, значение установится</li>
            <li>Кликните на кнопку очистки (×) - значение очистится</li>
            <li>Кликните по стрелке - dropdown откроется/закроется</li>
            <li>Начните поиск и кликните вне компонента - dropdown закроется</li>
            <li>Попробуйте клавишу Escape для закрытия dropdown</li>
          </ol>
        </div>
      </div>
    );
  },
};