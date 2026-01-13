import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppMultiSelect } from '../src/components/AppMultiSelect';

const meta: Meta<typeof AppMultiSelect> = {
  title: 'Components/AppMultiSelect',
  component: AppMultiSelect,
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
  { label: 'Уфа', value: 'ufa' },
  { label: 'Красноярск', value: 'krasnoyarsk' },
];

export const Default: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const WithValues: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    value: [
      { label: 'Москва', value: 'moscow' },
      { label: 'Санкт-Петербург', value: 'spb' },
    ],
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Clearable: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    value: [
      { label: 'Москва', value: 'moscow' },
      { label: 'Казань', value: 'kazan' },
    ],
    clearable: true,
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const WithError: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    error: 'Выберите хотя бы один город',
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Disabled: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    value: [
      { label: 'Москва', value: 'moscow' },
      { label: 'Санкт-Петербург', value: 'spb' },
    ],
    disabled: true,
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Required: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    required: true,
    options: mockOptions,
    onChange: (value) => console.log('Selected:', value),
  },
};

export const EmptyOptions: Story = {
  args: {
    label: 'Выберите города',
    placeholder: 'Поиск городов...',
    options: [],
    onChange: (value) => console.log('Selected:', value),
  },
};

export const Interactive: Story = {
  render: () => {
    const [selectedValues, setSelectedValues] = useState<{ label: string; value: string }[]>([]);
    const [lastAction, setLastAction] = useState<string>('');

    const handleChange = (values: { label: string; value: string }[]) => {
      setSelectedValues(values);
      setLastAction(`Выбрано ${values.length} элемент(ов): ${values.map(v => v.label).join(', ')}`);
    };

    return (
      <div style={{ padding: '20px', maxWidth: '500px' }}>
        <h3>Интерактивная демонстрация AppMultiSelect</h3>
        
        <div style={{ marginBottom: '20px' }}>
          <AppMultiSelect
            label="Выберите города"
            placeholder="Поиск городов..."
            clearable
            value={selectedValues}
            options={mockOptions}
            onChange={handleChange}
          />
        </div>

        <div style={{ 
          padding: '15px', 
          backgroundColor: '#f5f5f5', 
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Текущее состояние:</h4>
          <p style={{ margin: '5px 0', fontSize: '13px' }}>
            <strong>Выбранные значения:</strong> {
              selectedValues.length > 0 
                ? selectedValues.map(v => v.label).join(', ')
                : 'Не выбрано'
            }
          </p>
          <p style={{ margin: '5px 0', fontSize: '13px' }}>
            <strong>Количество:</strong> {selectedValues.length}
          </p>
          <p style={{ margin: '5px 0', fontSize: '13px' }}>
            <strong>Последнее действие:</strong> {lastAction || 'Нет действий'}
          </p>
        </div>

        <div style={{ fontSize: '13px', color: '#666' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Как тестировать:</h4>
          <ul style={{ margin: '0', paddingLeft: '20px' }}>
            <li>Кликните по полю для открытия списка</li>
            <li>Выберите несколько элементов (dropdown не закрывается)</li>
            <li>Начните вводить текст для поиска</li>
            <li>Удалите элемент, кликнув на × в chip</li>
            <li>Попробуйте кнопку "Очистить все" (×)</li>
          </ul>
        </div>
      </div>
    );
  },
};

export const AdvancedInteractive: Story = {
  render: () => {
    const [selectedValues, setSelectedValues] = useState<{ label: string; value: string }[]>([
      { label: 'Москва', value: 'moscow' },
      { label: 'Казань', value: 'kazan' },
    ]);
    const [actionLog, setActionLog] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const addToLog = (action: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setActionLog(prev => [`[${timestamp}] ${action}`, ...prev.slice(0, 9)]);
    };

    const handleChange = (values: { label: string; value: string }[]) => {
      const prevCount = selectedValues.length;
      const newCount = values.length;
      
      setSelectedValues(values);
      
      if (newCount > prevCount) {
        const newItem = values.find(v => !selectedValues.some(sv => sv.value === v.value));
        addToLog(`➕ Добавлено: "${newItem?.label}"`);
      } else if (newCount < prevCount) {
        const removedItem = selectedValues.find(sv => !values.some(v => v.value === sv.value));
        addToLog(`➖ Удалено: "${removedItem?.label}"`);
      }
      
      if (newCount === 0) {
        addToLog(`🗑️ Все значения очищены`);
      }
    };

    const clearLog = () => {
      setActionLog([]);
    };

    const resetState = () => {
      setSelectedValues([]);
      setSearchQuery('');
      setActionLog([]);
      addToLog(`🔄 Состояние сброшено`);
    };

    const presetSelection = () => {
      const preset = [
        { label: 'Москва', value: 'moscow' },
        { label: 'Санкт-Петербург', value: 'spb' },
        { label: 'Новосибирск', value: 'novosibirsk' },
      ];
      setSelectedValues(preset);
      addToLog(`🎯 Установлен пресет: ${preset.length} городов`);
    };

    return (
      <div style={{ padding: '20px', maxWidth: '700px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 20px 0' }}>Продвинутая демонстрация</h3>
            
            <AppMultiSelect
              label="Выберите города"
              placeholder="Начните вводить название..."
              clearable
              value={selectedValues}
              options={mockOptions}
              onChange={handleChange}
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
                  <strong>Количество выбранных:</strong> {selectedValues.length}
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Выбранные города:</strong> {
                    selectedValues.length > 0 
                      ? selectedValues.map(v => v.label).join(', ')
                      : '❌ Не выбрано'
                  }
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Values:</strong> {
                    selectedValues.length > 0 
                      ? `[${selectedValues.map(v => v.value).join(', ')}]`
                      : '[]'
                  }
                </p>
              </div>
            </div>

            <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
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
                🔄 Сбросить
              </button>
              <button 
                onClick={presetSelection}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                🎯 Пресет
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

          <div style={{ flex: 1, minWidth: '280px' }}>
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
            <li>Выберите несколько элементов - dropdown остается открытым</li>
            <li>Кликните на × в chip - элемент удалится</li>
            <li>Введите "Мос" - список отфильтруется</li>
            <li>Выберите отфильтрованный элемент</li>
            <li>Используйте кнопку "Очистить все" (× справа)</li>
            <li>Попробуйте кнопки "Пресет" и "Сбросить"</li>
          </ol>
        </div>
      </div>
    );
  },
};