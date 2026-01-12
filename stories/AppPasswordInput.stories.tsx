import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppPasswordInput } from '../src/components/AppPasswordInput';

const meta: Meta<typeof AppPasswordInput> = {
  title: 'Components/AppPasswordInput',
  component: AppPasswordInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    minLength: {
      control: { type: 'number', min: 1, max: 50 },
    },
    maxLength: {
      control: { type: 'number', min: 1, max: 100 },
    },
    showRequirements: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    onChange: (value) => console.log('Password:', value),
  },
};

export const WithMinLength: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Минимум 8 символов',
    minLength: 8,
    onChange: (value) => console.log('Password:', value),
  },
};

export const WithMaxLength: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Максимум 20 символов',
    maxLength: 20,
    onChange: (value) => console.log('Password:', value),
  },
};

export const WithRequirements: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите надежный пароль',
    minLength: 8,
    showRequirements: true,
    customValidation: {
      requireNumbers: true,
      requireUppercase: true,
      requireLowercase: true,
      requireSpecialChars: true,
    },
    onChange: (value) => console.log('Password:', value),
  },
};

export const WithStrengthIndicator: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    minLength: 6,
    customValidation: {
      requireNumbers: true,
      requireUppercase: true,
    },
    onChange: (value) => console.log('Password:', value),
  },
};

export const WithError: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    error: 'Пароль не соответствует требованиям',
    minLength: 8,
    showRequirements: true,
    onChange: (value) => console.log('Password:', value),
  },
};

export const Required: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    required: true,
    minLength: 8,
    onChange: (value) => console.log('Password:', value),
  },
};

export const Disabled: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    value: 'MyPassword123!',
    disabled: true,
    onChange: (value) => console.log('Password:', value),
  },
};

export const Interactive: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [lastAction, setLastAction] = useState<string>('');

    const handlePasswordChange = (value: string | number) => {
      setPassword(String(value));
      setLastAction(`Пароль изменен: ${String(value).length} символов`);
    };

    const handleConfirmPasswordChange = (value: string | number) => {
      setConfirmPassword(String(value));
      setLastAction(`Подтверждение изменено: ${String(value).length} символов`);
    };

    const passwordsMatch = password === confirmPassword && password.length > 0;

    return (
      <div style={{ padding: '20px', maxWidth: '400px' }}>
        <h3>Интерактивная демонстрация AppPasswordInput</h3>
        
        <div style={{ marginBottom: '20px' }}>
          <AppPasswordInput
            label="Новый пароль"
            placeholder="Введите новый пароль"
            value={password}
            onChange={handlePasswordChange}
            minLength={8}
            maxLength={50}
            showRequirements={true}
            customValidation={{
              requireNumbers: true,
              requireUppercase: true,
              requireLowercase: true,
              requireSpecialChars: true,
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <AppPasswordInput
            label="Подтвердите пароль"
            placeholder="Повторите пароль"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            error={confirmPassword.length > 0 && !passwordsMatch ? 'Пароли не совпадают' : undefined}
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
            <strong>Пароль:</strong> {password.length > 0 ? `${password.length} символов` : 'Не введен'}
          </p>
          <p style={{ margin: '5px 0', fontSize: '13px' }}>
            <strong>Подтверждение:</strong> {confirmPassword.length > 0 ? `${confirmPassword.length} символов` : 'Не введено'}
          </p>
          <p style={{ margin: '5px 0', fontSize: '13px' }}>
            <strong>Пароли совпадают:</strong> {passwordsMatch ? '✅ Да' : '❌ Нет'}
          </p>
          <p style={{ margin: '5px 0', fontSize: '13px' }}>
            <strong>Последнее действие:</strong> {lastAction || 'Нет действий'}
          </p>
        </div>

        <div style={{ fontSize: '13px', color: '#666' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Как тестировать:</h4>
          <ul style={{ margin: '0', paddingLeft: '20px' }}>
            <li>Введите пароль и наблюдайте за индикатором силы</li>
            <li>Посмотрите, как меняются требования</li>
            <li>Попробуйте разные комбинации символов</li>
            <li>Введите подтверждение пароля</li>
            <li>Проверьте валидацию совпадения паролей</li>
          </ul>
        </div>
      </div>
    );
  },
};

export const AdvancedValidation: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    const [validationLog, setValidationLog] = useState<string[]>([]);

    const addToLog = (message: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setValidationLog(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 9)]);
    };

    const handlePasswordChange = (value: string | number) => {
      const newPassword = String(value);
      setPassword(newPassword);
      
      // Анализ изменений
      if (newPassword.length === 0) {
        addToLog('🗑️ Пароль очищен');
      } else if (newPassword.length >= 8) {
        if (/\d/.test(newPassword) && /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword) && /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword)) {
          addToLog('🔐 Сильный пароль - все требования выполнены');
        } else {
          addToLog('⚡ Пароль соответствует минимальным требованиям');
        }
      } else {
        addToLog(`📏 Пароль слишком короткий: ${newPassword.length}/8 символов`);
      }
    };

    const clearLog = () => {
      setValidationLog([]);
    };

    const resetPassword = () => {
      setPassword('');
      setValidationLog([]);
      addToLog('🔄 Пароль сброшен');
    };

    return (
      <div style={{ padding: '20px', maxWidth: '700px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 20px 0' }}>Продвинутая валидация</h3>
            
            <AppPasswordInput
              label="Пароль с полной валидацией"
              placeholder="Создайте надежный пароль"
              value={password}
              onChange={handlePasswordChange}
              minLength={8}
              maxLength={50}
              showRequirements={true}
              customValidation={{
                requireNumbers: true,
                requireUppercase: true,
                requireLowercase: true,
                requireSpecialChars: true,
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
                📊 Анализ пароля
              </h4>
              <div style={{ fontSize: '13px' }}>
                <p style={{ margin: '5px 0' }}>
                  <strong>Длина:</strong> {password.length} символов
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Содержит цифры:</strong> {/\d/.test(password) ? '✅' : '❌'}
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Содержит заглавные:</strong> {/[A-Z]/.test(password) ? '✅' : '❌'}
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Содержит строчные:</strong> {/[a-z]/.test(password) ? '✅' : '❌'}
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Содержит спец. символы:</strong> {/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? '✅' : '❌'}
                </p>
              </div>
            </div>

            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
              <button 
                onClick={resetPassword}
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
            <h4 style={{ margin: '0 0 15px 0', fontSize: '14px' }}>📝 Лог валидации</h4>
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
              {validationLog.length === 0 ? (
                <div style={{ color: '#6c757d', fontStyle: 'italic' }}>
                  Лог пуст. Начните вводить пароль...
                </div>
              ) : (
                validationLog.map((log, index) => (
                  <div 
                    key={index} 
                    style={{ 
                      marginBottom: '4px',
                      paddingBottom: '4px',
                      borderBottom: index === validationLog.length - 1 ? 'none' : '1px solid #e9ecef'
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
            <li>Введите короткий пароль (менее 8 символов)</li>
            <li>Добавьте цифры и посмотрите на изменение требований</li>
            <li>Добавьте заглавные и строчные буквы</li>
            <li>Добавьте специальные символы (!@#$%^&*)</li>
            <li>Попробуйте очень длинный пароль</li>
            <li>Наблюдайте за индикатором силы пароля</li>
          </ol>
        </div>
      </div>
    );
  },
};